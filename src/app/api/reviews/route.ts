import { NextResponse } from "next/server";
import { Resend } from "resend";
import { EMAIL, SITE_URL } from "@/lib/site";
import { clientIp } from "@/lib/brief";
import { reviewInput, type ReviewField } from "@/lib/reviews";
import { hashIp, savePendingReview } from "@/lib/reviews-store";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 8_000;
const FROM_ADDRESS = "onboarding@resend.dev";

function fail(error: string, status: number, field?: ReviewField) {
  return NextResponse.json({ ok: false, error, field }, { status });
}

/** Visitors post a review here. It is saved as pending and never shown until Adhil approves it. */
export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) return fail("Not allowed.", 403);
  if (Number(request.headers.get("content-length") ?? 0) > MAX_BODY_BYTES) return fail("That review is too long.", 413);

  const raw = await request.json().catch(() => null);
  if (!raw || typeof raw !== "object") return fail("The review could not be read. Try again.", 400);

  const parsed = reviewInput.safeParse(raw);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    const key = issue?.path[0];
    const field = key === "rating" || key === "name" || key === "role" || key === "body" ? key : undefined;
    return fail(issue?.message ?? "Check the form and try again.", 400, field);
  }
  const input = parsed.data;

  // Bots fill the hidden field or answer instantly. Say thanks and drop it.
  if (input.website.trim() !== "" || (input.openedAt > 0 && Date.now() - input.openedAt < 2000)) {
    return NextResponse.json({ ok: true });
  }

  if (!process.env.INBOX_DATABASE_URL) {
    return fail(`Reviews are not open yet. Email ${EMAIL} instead.`, 503);
  }

  let result;
  try {
    result = await savePendingReview(input, hashIp(clientIp(request.headers)));
  } catch (error) {
    console.error("Review save failed:", error instanceof Error ? error.message : "unknown");
    return fail(`Reviews are not open yet. Email ${EMAIL} instead.`, 503);
  }
  if (result === "duplicate") return NextResponse.json({ ok: true });
  if (result === "rate_limited") return fail("You have sent several reviews already. Try again later.", 429);
  if (result === "full") return fail("Too many reviews are waiting right now. Try again in a few days.", 503);

  // Tell Adhil, the same way the brief form does. The review is already saved, so a failure here is ignored.
  const apiKey = process.env.RESEND_API_KEY;
  if (apiKey) {
    try {
      await new Resend(apiKey).emails.send({
        from: FROM_ADDRESS,
        to: EMAIL,
        subject: `New review waiting: ${input.rating} of 5 from ${input.name}`.slice(0, 150),
        text: [
          `${input.name}${input.role ? `, ${input.role}` : ""}`,
          `Rating: ${input.rating} of 5`,
          "",
          input.body,
          "",
          `Approve or delete it here: ${SITE_URL}/inbox`,
        ].join("\n"),
      });
    } catch (error) {
      console.error("Review email failed:", error instanceof Error ? error.message : "unknown");
    }
  }
  return NextResponse.json({ ok: true });
}
