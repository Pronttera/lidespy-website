import { ArrowRight } from "@/components/icons";
import Image from "next/image";

export default function ContactCTA() {
  return (
    <section className="border-t border-ink/12 bg-red-700">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-5 page-x py-[clamp(52px,5.5vw,84px)] text-center">
        
        <h2 className="m-0 text-[clamp(28px,3.2vw,46px)] leading-[1.05] font-medium tracking-[-0.03em] text-white text-pretty">
          Rather see it run on your data?
        </h2>

        <p className="m-0 max-w-[650px] text-[clamp(15px,1.2vw,18px)] leading-[1.6] text-white/80 text-pretty">
          Get a qualified intent database and map a six-week program to your
          pipeline target.
        </p>

        <a
          href="tel:+917057255534"
          className="group mt-4 flex h-[72px] w-full max-w-[420px] items-center justify-between rounded-ui border border-ink/15 bg-white px-6 text-ink shadow-[0_12px_28px_rgba(0,0,0,0.10)] transition-all duration-300 hover:-translate-y-1 hover:border-brand-cta"
        >
          <span className="flex items-center gap-4">
            <Image
              src="https://img.icons8.com/fluency/96/phone.png"
              alt=""
              aria-hidden
              width={24}
              height={24}
              className="h-6 w-6"
              unoptimized
            />
            <span className="flex flex-col items-start leading-tight">
              <span className="text-[16px] font-semibold">Call</span>
              <span className="text-[14px] text-ink/70">+91 70572 55534</span>
            </span>
          </span>

          <ArrowRight
            size={18}
            className="text-brand-cta transition-transform group-hover:translate-x-1"
          />
        </a>
      </div>
    </section>
  );
}