import { createChat } from "@/util/chat-store";
import { redirect } from "next/navigation";

export default async function Page() {
  const id = await createChat();

  redirect(`/chat/${id}`);
}
