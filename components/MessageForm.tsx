"use client";

import { Check, Loader2, Send } from "lucide-react";
import { FormEvent, useMemo, useState } from "react";

type SubmitState = "idle" | "submitting" | "success" | "error";

export function MessageForm() {
  const [nickname, setNickname] = useState("");
  const [content, setContent] = useState("");
  const [anonymous, setAnonymous] = useState(false);
  const [state, setState] = useState<SubmitState>("idle");
  const [error, setError] = useState("");

  const count = useMemo(() => content.trim().length, [content]);
  const isValid = nickname.trim().length > 0 && count > 0 && count <= 5000;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!isValid) {
      setState("error");
      setError("请填写昵称和留言，留言内容最多5000字。");
      return;
    }

    setState("submitting");

    const response = await fetch("/api/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        nickname,
        content,
        anonymous
      })
    });

    if (!response.ok) {
      const data = (await response.json().catch(() => null)) as {
        error?: string;
      } | null;
      setState("error");
      setError(data?.error || "提交失败，请稍后再试。");
      return;
    }

    setState("success");
    setNickname("");
    setContent("");
    setAnonymous(false);
  }

  if (state === "success") {
    return (
      <section className="soft-card received-mark mx-auto max-w-xl rounded-[28px] p-8 text-center">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-morning text-ink">
          <Check aria-hidden size={30} />
        </div>
        <h1 className="font-serif text-3xl text-ink">留言已收到</h1>
        <p className="mt-4 text-base leading-8 text-muted">
          你的留言将在7月21日解锁。
        </p>
        <button
          className="capsule-button mt-8 px-6 py-3 text-sm font-medium"
          onClick={() => setState("idle")}
          type="button"
        >
          再写一条
        </button>
      </section>
    );
  }

  return (
    <form
      className="soft-card mx-auto max-w-2xl rounded-[28px] p-6 sm:p-8"
      onSubmit={onSubmit}
    >
      <div className="mb-8">
        <p className="text-sm text-muted">写给7月21日</p>
        <h1 className="mt-2 font-serif text-3xl text-ink sm:text-4xl">
          留下一句话
        </h1>
      </div>

      <label className="block">
        <span className="text-sm font-medium text-ink">昵称</span>
        <input
          className="text-input mt-2 px-4 py-3"
          maxLength={80}
          name="nickname"
          onChange={(event) => setNickname(event.target.value)}
          placeholder="写下你希望被记住的名字"
          required
          value={nickname}
        />
      </label>

      <label className="mt-6 block">
        <span className="text-sm font-medium text-ink">留言内容</span>
        <textarea
          className="text-input mt-2 min-h-[220px] resize-y px-4 py-3 leading-7"
          maxLength={5000}
          name="content"
          onChange={(event) => setContent(event.target.value)}
          placeholder="可以是一句祝福，也可以是一段旧时光。"
          required
          value={content}
        />
      </label>

      <div className="mt-3 flex items-center justify-between gap-4 text-sm text-muted">
        <label className="flex cursor-pointer items-center gap-3">
          <input
            checked={anonymous}
            className="h-4 w-4 rounded border-morning-strong text-morning-strong"
            onChange={(event) => setAnonymous(event.target.checked)}
            type="checkbox"
          />
          匿名展示
        </label>
        <span>{count}/5000</span>
      </div>

      {error ? <p className="mt-5 text-sm text-red-700">{error}</p> : null}

      <button
        className="capsule-button mt-8 w-full px-6 py-4 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60"
        disabled={state === "submitting"}
        type="submit"
      >
        {state === "submitting" ? (
          <Loader2 aria-hidden className="animate-spin" size={18} />
        ) : (
          <Send aria-hidden size={18} />
        )}
        提交留言
      </button>
    </form>
  );
}
