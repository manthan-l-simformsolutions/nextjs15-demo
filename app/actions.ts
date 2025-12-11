"use server";

import { revalidatePath } from "next/cache";
import { FeedbackItem, getFeedback, saveFeedback } from "@/lib/feedback";

type FeedbackState = {
  error?: string;
};

export async function addFeedback(
  _prevState: FeedbackState,
  formData: FormData
): Promise<FeedbackState> {
  const message = formData.get("message")?.toString().trim();

  if (!message) {
    return { error: "Please share a short note so we can capture it." };
  }

  const newItem: FeedbackItem = {
    id: crypto.randomUUID(),
    message: message.slice(0, 240),
    createdAt: new Date().toISOString(),
  };

  const items = [newItem, ...(await getFeedback())].slice(0, 5);
  await saveFeedback(items);
  revalidatePath("/");

  return {};
}

