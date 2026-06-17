"use client";

import { LockKeyhole, RefreshCw } from "lucide-react";
import { useEffect, useState } from "react";
import { formatDate } from "@/lib/date";

type Message = {
  id: string;
  nickname: string;
  content: string;
  anonymous: boolean;
  created_at: string;
};

type WallState =
  | { status: "loading" }
  | { status: "locked" }
  | { status: "ready"; messages: Message[] }
  | { status: "error"; error: string };

export function WallClient() {
  const [state, setState] = useState<WallState>({ status: "loading" });

  async function loadMessages() {
    setState({ status: "loading" });
    const response = await fetch("/api/messages", { cache: "no-store" });
    const data = await response.json().catch(() => null);

    if (!response.ok) {
      setState({
        status: "error",
        error: data?.error || "留言墙暂时无法打开。"
      });
      return;
    }

    if (data?.locked) {
      setState({ status: "locked" });
      return;
    }

    setState({ status: "ready", messages: data.messages || [] });
  }

  useEffect(() => {
    loadMessages();
  }, []);

  if (state.status === "loading") {
    return (
      <section className="soft-card mx-auto max-w-2xl rounded-[28px] p-8 text-center">
        <RefreshCw aria-hidden className="mx-auto animate-spin text-morning-strong" />
        <p className="mt-4 text-muted">正在确认时间胶囊状态</p>
      </section>
    );
  }

  if (state.status === "locked") {
    return (
      <section className="soft-card mx-auto max-w-2xl rounded-[28px] p-8 text-center">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-biscuit/70 text-ink">
          <LockKeyhole aria-hidden size={28} />
        </div>
        <h1 className="font-serif text-3xl text-ink">生日胶囊尚未开启</h1>
        <p className="mt-4 text-base leading-8 text-muted">
          所有留言将在7月21日统一公开
        </p>
      </section>
    );
  }

  if (state.status === "error") {
    return (
      <section className="soft-card mx-auto max-w-2xl rounded-[28px] p-8 text-center">
        <h1 className="font-serif text-3xl text-ink">留言墙暂时无法打开</h1>
        <p className="mt-4 text-muted">{state.error}</p>
        <button
          className="capsule-button mt-8 px-6 py-3 text-sm font-medium"
          onClick={loadMessages}
          type="button"
        >
          重新尝试
        </button>
      </section>
    );
  }

  return (
    <section>
      <div className="mb-8 text-center">
        <p className="text-sm text-muted">7月21日已解锁</p>
        <h1 className="mt-2 font-serif text-4xl text-ink">留言墙</h1>
      </div>

      {state.messages.length === 0 ? (
        <div className="soft-card mx-auto max-w-2xl rounded-[28px] p-8 text-center text-muted">
          还没有公开留言。
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {state.messages.map((message) => (
            <article
              className="soft-card rounded-[24px] p-6"
              key={message.id}
            >
              <p className="text-sm font-semibold text-ink">
                {message.anonymous ? "来自一位朋友" : message.nickname}
              </p>
              <p className="mt-4 whitespace-pre-wrap break-words text-base leading-8 text-ink">
                {message.content}
              </p>
              <p className="mt-6 text-xs text-muted">
                {formatDate(message.created_at)}
              </p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
