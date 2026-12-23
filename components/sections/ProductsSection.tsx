"use client";

import AnimatedSection from "@/components/ui/AnimatedSection";
import { useSiteContent } from "@/components/providers/site-language-provider";

export default function ProductsSection() {
  const { products, ui } = useSiteContent();
  const copy = ui.productsSection;

  return (
    <section id="products" className="scroll-mt-24 py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <AnimatedSection animation="fade-up">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[#4d6b2f] dark:text-indigo-400">
              {copy.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#1f2a1f] dark:text-white sm:text-4xl">
              {copy.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#3d4a3d] dark:text-zinc-400">
              {copy.description}
            </p>
          </div>
        </AnimatedSection>

        <AnimatedSection
          animation="stagger"
          stagger
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {products.map((product) => {
            const isLive = product.status === "live";

            return (
              <article
                key={product.name}
                className="flex flex-col items-start rounded-2xl border border-[#1f2a1f]/10 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
              >
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    isLive
                      ? "bg-[#4d6b2f] text-white"
                      : "bg-[#c48738]/15 text-[#7a4d18] dark:text-amber-300"
                  }`}
                >
                  {isLive ? copy.liveLabel : copy.comingSoonLabel}
                </span>
                <h3 className="mt-5 text-xl font-bold text-[#1f2a1f] dark:text-white">
                  {product.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#3d4a3d] dark:text-zinc-400">
                  {product.description}
                </p>
                {product.link && (
                  <a
                    href={product.link.href}
                    className="mt-6 inline-flex items-center justify-center rounded-xl bg-[#1f2a1f] px-5 py-2.5 text-sm font-medium text-white no-underline transition-opacity hover:opacity-90 dark:bg-white dark:text-zinc-900"
                  >
                    {product.link.label}
                  </a>
                )}
              </article>
            );
          })}
        </AnimatedSection>
      </div>
    </section>
  );
}
