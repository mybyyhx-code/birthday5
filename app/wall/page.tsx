import { SiteFrame } from "@/components/SiteFrame";
import { WallClient } from "@/components/WallClient";

export default function WallPage() {
  return (
    <SiteFrame>
      <section className="py-12 sm:py-20">
        <WallClient />
      </section>
    </SiteFrame>
  );
}
