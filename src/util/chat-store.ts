import { generateId, UIMessage } from "ai";
import { existsSync, mkdirSync } from "node:fs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

export async function createChat(): Promise<string> {
  const id = generateId();
  await writeFile(getChatFile(id), "[]");

  return id;
}

export async function loadChat(id: string) {
  return JSON.parse(await readFile(getChatFile(id), "utf-8"));
}

export async function saveChat(id: string, messages: UIMessage[]) {
  await writeFile(getChatFile(id), JSON.stringify(messages, null, 2));
}

function getChatFile(id: string): string {
  const chatDir = path.join(process.cwd(), ".chats");
  if (!existsSync(chatDir)) mkdirSync(chatDir, { recursive: true });
  return path.join(chatDir, `${id}.json`);
}
