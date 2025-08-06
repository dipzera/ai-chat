import Chat from "@/features/chat";
import { loadChat } from "@/util/chat-store";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function Page({ params }: Props) {
  const { id } = await params;
  const messages = await loadChat(id);

  return <Chat id={id} initialMessages={messages} />;
}
