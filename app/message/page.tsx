import { MessageForm } from "@/components/MessageForm";
import { SiteFrame } from "@/components/SiteFrame";

export default function MessagePage() {
  return (
    <SiteFrame>
      <section className="py-12 sm:py-20">
        <MessageForm />
      </section>
    </SiteFrame>
  );
}
