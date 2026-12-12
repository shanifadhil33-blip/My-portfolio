import { z } from "zod";

export const REVIEW_LIMITS = {
  nameMin: 2,
  nameMax: 80,
  roleMax: 100,
  bodyMin: 20,
  bodyMax: 800,
} as const;

/** Visitors cannot post links: reviews are plain text only, and links are the usual spam. */
const LINK = /(https?:\/\/|www\.|\b[a-z0-9-]+\.(com|net|org|io|co|ru|xyz|top|biz|info)\b)/i;
const CONTROL = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g;

const clean = (value: string) => value.replace(CONTROL, "").replace(/[ \t]+/g, " ").trim();

export const reviewInput = z.object({
  rating: z.coerce.number().int("Choose a star rating.").min(1, "Choose a star rating.").max(5, "Choose a star rating."),
  name: z
    .string()
    .transform(clean)
    .pipe(
      z
        .string()
        .min(REVIEW_LIMITS.nameMin, "Enter your name.")
        .max(REVIEW_LIMITS.nameMax, "Your name is too long.")
        .refine((v) => !LINK.test(v), "Leave links out of your name."),
    ),
  role: z
    .string()
    .transform(clean)
    .pipe(
      z
        .string()
        .max(REVIEW_LIMITS.roleMax, "Company or role is too long.")
        .refine((v) => !LINK.test(v), "Leave links out of the company or role."),
    ),
  body: z
    .string()
    .transform((v) => clean(v).replace(/\n{3,}/g, "\n\n"))
    .pipe(
      z
        .string()
        .min(REVIEW_LIMITS.bodyMin, `Write at least ${REVIEW_LIMITS.bodyMin} characters.`)
        .max(REVIEW_LIMITS.bodyMax, `Keep it under ${REVIEW_LIMITS.bodyMax} characters.`)
        .refine((v) => !LINK.test(v), "Leave links out of the review."),
    ),
  /** Honeypot: people never see this field, so anything in it is a bot. */
  website: z.string().max(500).default(""),
  /** When the form was opened (ms). A review sent within two seconds is a bot. */
  openedAt: z.coerce.number().default(0),
});

export type ReviewInput = z.infer<typeof reviewInput>;
export type ReviewField = "rating" | "name" | "role" | "body";

export type PublicReview = {
  id: string;
  name: string;
  role: string | null;
  rating: number;
  body: string;
  created_at: string;
};
