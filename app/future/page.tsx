import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SiteFrame } from "@/components/SiteFrame";

export default function FuturePage() {
  return (
    <SiteFrame showWallLink={false}>
      <section className="flex min-h-[calc(100vh-88px)] items-center py-12">
        <div className="soft-card mx-auto max-w-2xl rounded-[30px] px-6 py-10 text-center sm:px-12">
          <p className="text-sm text-muted">给未来的自己</p>
          <h1 className="mt-4 font-serif text-3xl leading-tight text-ink sm:text-5xl">
            正在努力考研的 Yibo：
          </h1>
          <div className="mt-8 space-y-6 text-lg leading-9 text-ink sm:text-xl sm:leading-10">
            <p>
              希望你看到这里的时候，
              <br />
              已经成为了更好的自己。
            </p>
            <p>
              无论结果如何，
              <br />
              请记得感谢那个仍然愿意认真生活的自己。
            </p>
          </div>
          <Link
            className="capsule-button mt-10 px-6 py-3 text-sm font-medium"
            href="/"
          >
            <ArrowLeft aria-hidden size={18} />
            回到首页
          </Link>
        </div>
      </section>
    </SiteFrame>
  );
}
