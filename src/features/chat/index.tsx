"use client";

import { UIMessage, useChat } from "@ai-sdk/react";
import ChatThread from "./chat-thread";
import ChatInput from "./chat-input";
import { DefaultChatTransport } from "ai";

type Props = {
  id?: string;
  initialMessages?: UIMessage[];
};

export default function Chat({ id, initialMessages }: Props) {
  const { messages, status, sendMessage } = useChat({
    id,
    messages: initialMessages,
    transport: new DefaultChatTransport({
      api: "/api/chat",
    }),
  });

  const onSendMessage = async (message: string) => {
    await sendMessage({
      text: message,
    });
  };

  return (
    <div className="flex flex-col h-screen w-full bg-gray-900">
      <div className="bg-gray-800 border-b border-gray-700 text-white p-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-xl font-semibold">AI Chat</h1>
        </div>
      </div>

      <div className="flex-1 bg-gray-900">
        <div className="max-w-4xl mx-auto h-full flex flex-col">
          <ChatThread messages={messages} />
          <ChatInput
            onSendMessage={onSendMessage}
            isLoading={status === "streaming"}
          />
        </div>
      </div>
    </div>
  );
}
