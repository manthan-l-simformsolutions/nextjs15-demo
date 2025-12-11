import { cookies } from "next/headers";

export type FeedbackItem = {
  id: string;
  message: string;
  createdAt: string;
};

const COOKIE_KEY = "demo-feedback";

export async function getFeedback(): Promise<FeedbackItem[]> {
  const raw = (await cookies()).get(COOKIE_KEY)?.value;
  if (!raw) return [];

  try {
    const parsed = JSON.parse(raw) as FeedbackItem[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function saveFeedback(items: FeedbackItem[]) {
  (await cookies()).set({
    name: COOKIE_KEY,
    value: JSON.stringify(items),
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

