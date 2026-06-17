import Link from "next/link";

type SiteFrameProps = {
  children: React.ReactNode;
  showWallLink?: boolean;
};

export function SiteFrame({ children, showWallLink = true }: SiteFrameProps) {
  return (
    <main className="page-shell relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-morning-strong/30 to-transparent" />
      <nav className="mx-auto flex w-full max-w-5xl items-center justify-between py-2 text-sm text-muted">
        <Link className="font-serif text-base text-ink" href="/">
          mybhappybirthday
        </Link>
        {showWallLink ? (
          <div className="flex items-center gap-5">
            <Link className="transition hover:text-ink" href="/message">
              写留言
            </Link>
            <Link className="transition hover:text-ink" href="/wall">
              留言墙
            </Link>
          </div>
        ) : null}
      </nav>
      <div className="mx-auto w-full max-w-5xl">{children}</div>
    </main>
  );
}
