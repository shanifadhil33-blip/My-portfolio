import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { inboxOwner } from "@/lib/inbox/auth";
import { approveReview, deleteReview } from "@/lib/reviews-store";

export const runtime = "nodejs";

/** Approve or delete a visitor review. Only the signed in owner can call this. */
export async function POST(req: Request) {
  if (!(await inboxOwner())) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  const origin = req.headers.get("origin");
  if (origin && origin !== new URL(req.url).origin) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  const form = await req.formData().catch(() => null);
  const id = String(form?.get("id") ?? "");
  const action = String(form?.get("action") ?? "");
  if (!/^[0-9a-f-]{36}$/.test(id) || (action !== "approve" && action !== "delete")) {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }
  if (action === "approve") await approveReview(id);
  else await deleteReview(id);
  revalidatePath("/");
  return NextResponse.redirect(new URL("/inbox", req.url), 303);
}
