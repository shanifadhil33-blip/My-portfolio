import "server-only";
import { createHmac } from "node:crypto";
import { sql } from "@/lib/inbox/db";
import type { PublicReview, ReviewInput } from "@/lib/reviews";

/** Per visitor limits, counted in the database so they hold across serverless instances. */
export const MAX_PER_HOUR = 3;
export const MAX_PER_DAY = 6;
/** Stops a flood from filling the free database while Adhil is away. */
export const MAX_PENDING = 60;

/** Only a keyed hash of the IP is stored, never the address itself. */
export function hashIp(ip: string) {
  const key = process.env.FEEDBACK_SECRET || "portfolio-reviews";
  return createHmac("sha256", key).update(ip).digest("hex").slice(0, 32);
}

export async function approvedReviews(limit = 12): Promise<PublicReview[]> {
  try {
    const rows = await sql()`SELECT id, name, role, rating, body, created_at FROM reviews
      WHERE status = 'approved' ORDER BY approved_at DESC NULLS LAST, created_at DESC LIMIT ${limit}`;
    return rows.map((r) => ({
      id: String(r.id),
      name: String(r.name),
      role: r.role ? String(r.role) : null,
      rating: Number(r.rating),
      body: String(r.body),
      created_at: new Date(r.created_at as string).toISOString(),
    }));
  } catch {
    // Table not created yet, or the database is asleep: the section shows its form and no reviews.
    return [];
  }
}

export type SaveResult = "saved" | "duplicate" | "rate_limited" | "full";

export async function savePendingReview(input: ReviewInput, ipHash: string): Promise<SaveResult> {
  const db = sql();
  const [c] = await db`SELECT
      count(*) FILTER (WHERE ip_hash = ${ipHash} AND created_at > now() - interval '1 hour')::int AS hour,
      count(*) FILTER (WHERE ip_hash = ${ipHash} AND created_at > now() - interval '1 day')::int AS day,
      count(*) FILTER (WHERE ip_hash = ${ipHash} AND body = ${input.body} AND created_at > now() - interval '1 day')::int AS same,
      count(*) FILTER (WHERE status = 'pending')::int AS pending
    FROM reviews`;
  if (c.same > 0) return "duplicate";
  if (c.hour >= MAX_PER_HOUR || c.day >= MAX_PER_DAY) return "rate_limited";
  if (c.pending >= MAX_PENDING) return "full";
  await db`INSERT INTO reviews (name, role, rating, body, status, ip_hash)
    VALUES (${input.name}, ${input.role || null}, ${input.rating}, ${input.body}, 'pending', ${ipHash})`;
  return "saved";
}

export type AdminReview = PublicReview & { status: "pending" | "approved" };

/** For the signed in inbox only. */
export async function reviewsForAdmin(): Promise<AdminReview[] | null> {
  try {
    const rows = await sql()`SELECT id, name, role, rating, body, status, created_at FROM reviews
      ORDER BY (status = 'pending') DESC, created_at DESC LIMIT 100`;
    return rows.map((r) => ({
      id: String(r.id),
      name: String(r.name),
      role: r.role ? String(r.role) : null,
      rating: Number(r.rating),
      body: String(r.body),
      status: r.status === "approved" ? "approved" : "pending",
      created_at: new Date(r.created_at as string).toISOString(),
    }));
  } catch {
    return null; // table not created yet
  }
}

export async function approveReview(id: string) {
  await sql()`UPDATE reviews SET status = 'approved', approved_at = now() WHERE id = ${id}`;
}

export async function deleteReview(id: string) {
  await sql()`DELETE FROM reviews WHERE id = ${id}`;
}
