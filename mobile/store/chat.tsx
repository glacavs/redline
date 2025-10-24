// store/chat.tsx
import React, { createContext, useContext, useMemo, useState } from "react";

export type MsgUI = {
  id: string;
  mine: boolean;
  text: string;
  ts: number;
  status?: "sending" | "sent" | "delivered" | "read";
};

type ChatState = {
  me: string;
  setMe: (v: string) => void;
  conversations: Record<string, MsgUI[]>;
  ensureConv: (peerId: string) => MsgUI[];
  addIncoming: (peerId: string, text: string) => void;
  addOutgoing: (peerId: string, text: string) => void;
};

const ChatCtx = createContext<ChatState | null>(null);

export function useChatStore() {
  const ctx = useContext(ChatCtx);
  if (!ctx) throw new Error("ChatProvider ausente");
  return ctx;
}

export function ChatProvider({ children }: { children: React.ReactNode }) {
  const [me, setMe] = useState("+5599999999999");
  const [conversations, setConversations] = useState<Record<string, MsgUI[]>>({
    "+5511888888888": [
      {
        id: "m1",
        mine: true,
        text: "Teste",
        ts: Date.now() - 1000 * 60 * 2,
        status: "read",
      },
    ],
  });

  const ensureConv = (peerId: string) => {
    return (conversations[peerId] ??= []);
  };

  const addIncoming = (peerId: string, text: string) => {
    setConversations((old) => {
      const next = { ...old };
      const arr = (next[peerId] ??= []);
      arr.push({ id: `in-${Date.now()}`, mine: false, text, ts: Date.now() });
      return next;
    });
  };

  const addOutgoing = (peerId: string, text: string) => {
    setConversations((old) => {
      const next = { ...old };
      const arr = (next[peerId] ??= []);
      arr.push({
        id: `out-${Date.now()}`,
        mine: true,
        text,
        ts: Date.now(),
        status: "sent",
      });
      return next;
    });
  };

  const value = useMemo(
    () => ({ me, setMe, conversations, ensureConv, addIncoming, addOutgoing }),
    [me, conversations]
  );

  return <ChatCtx.Provider value={value}>{children}</ChatCtx.Provider>;
}
