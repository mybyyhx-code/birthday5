import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Countdown } from "@/components/Countdown";
import { SiteFrame } from "@/components/SiteFrame";
import { DEFAULT_UNLOCK_DATE } from "@/lib/date";

export default function HomePage() {
  const unlockDateIso = process.env.UNLOCK_DATE || DEFAULT_UNLOCK_DATE;

  return (
    <SiteFrame>
      <section className="flex min-h-[calc(100vh-88px)] items-center py-12">
        <div className="mx-auto w-full max-w-3xl text-center">
          <div className="mb-8 flex justify-center">
            <Countdown unlockDateIso={unlockDateIso} />
          </div>

          <h1 className="font-serif text-4xl leading-tight text-ink sm:text-6xl">
            🎂 mybhappybirthday
          </h1>

          <div className="soft-card mx-auto mt-10 max-w-2xl rounded-[30px] px-6 py-8 sm:px-12 sm:py-10">
            <div className="space-y-6 whitespace-pre-line text-lg leading-9 text-ink sm:text-xl sm:leading-10">
              <p>你好。</p>
              <p>
                如果你来到这里，
                <br />
                说明你曾经在我的人生中留下过痕迹。
              </p>
              <p>
                无论现在我们是否经常联系，
                <br />
                都感谢那段共同走过的时光。
              </p>
              <p>
                如果愿意的话，
                <br />
                给未来的你我留一句话吧。
              </p>
            </div>
          </div>

          <div className="mt-10">
            <Link
              className="capsule-button px-7 py-4 text-base font-semibold"
              href="/message"
            >
              写留言
              <ArrowRight aria-hidden size={18} />
            </Link>
          </div>

          <Link
            className="mt-14 inline-flex text-xs text-muted/20 transition hover:text-muted focus:text-muted"
            href="/future"
          >
            给未来的自己
          </Link>
        </div>
      </section>
    </SiteFrame>
  );
}
