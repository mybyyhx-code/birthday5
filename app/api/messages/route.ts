import { NextRequest, NextResponse } from "next/server";
import { isUnlocked } from "@/lib/date";
import { checkMessageRateLimit } from "@/lib/rateLimit";
import { sanitizeText } from "@/lib/sanitize";
import { getSupabaseAdmin, MessageRecord } from "@/lib/supabase";

export const dynamic = "force-dynamic";

function getClientIp(request: NextRequest) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const realIp = request.headers.get("x-real-ip");
  return forwardedFor?.split(",")[0]?.trim() || realIp || "unknown";
}

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);

  if (!checkMessageRateLimit(ip)) {
    return NextResponse.json(
      { error: "提交太频繁了，请稍后再试。" },
      { status: 429 }
    );
  }

  const body = await request.json().catch(() => null);
  const nickname = sanitizeText(body?.nickname).slice(0, 80);
  const content = sanitizeText(body?.content);
  const anonymous = Boolean(body?.anonymous);

  if (!nickname) {
    return NextResponse.json({ error: "请填写昵称。" }, { status: 400 });
  }

  if (content.length < 1 || content.length > 5000) {
    return NextResponse.json(
      { error: "留言内容需为1到5000字。" },
      { status: 400 }
    );
  }

  let supabase;
  try {
    supabase = getSupabaseAdmin();
  } catch {
    return NextResponse.json(
      { error: "服务端 Supabase 环境变量尚未配置。" },
      { status: 500 }
    );
  }

  const { error } = await supabase.from("messages").insert({
    nickname,
    content,
    anonymous,
    approved: true
  });

  if (error) {
    return NextResponse.json(
      { error: "留言暂时没有保存成功，请稍后再试。" },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true });
}

export async function GET() {
  if (!isUnlocked()) {
    return NextResponse.json({ locked: true, messages: [] });
  }

  let supabase;
  try {
    supabase = getSupabaseAdmin();
  } catch {
    return NextResponse.json(
      { error: "服务端 Supabase 环境变量尚未配置。" },
      { status: 500 }
    );
  }

  const { data, error } = await supabase
    .from("messages")
    .select("id,nickname,content,anonymous,created_at,approved")
    .eq("approved", true)
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json(
      { error: "留言墙暂时无法读取。" },
      { status: 500 }
    );
  }

  const messages = ((data || []) as MessageRecord[]).map((message) => ({
    id: message.id,
    nickname: message.nickname,
    content: message.content,
    anonymous: message.anonymous,
    created_at: message.created_at
  }));

  return NextResponse.json({ locked: false, messages });
}
