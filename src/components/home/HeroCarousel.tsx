"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { HERO_SLIDES } from "@/lib/data/home";
import { cn } from "@/lib/cn";

export function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (paused || reducedMotion) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [paused, reducedMotion]);

  const slide = HERO_SLIDES[index];

  return (
    <section
      aria-label="À la une"
      className="relative overflow-hidden rounded-md border border-line bg-ink"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="relative h-[210px] sm:h-[280px] lg:h-[340px]">
        {HERO_SLIDES.map((entry, position) => (
          <Image
            key={entry.image}
            src={entry.image}
            alt=""
            fill
            priority={position === 0}
            sizes="(max-width: 1024px) 100vw, 820px"
            className={cn(
              "object-cover object-[72%_center] transition-opacity duration-700",
              position === index ? "opacity-100" : "opacity-0",
            )}
          />
        ))}

        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/5" />

        <div className="relative flex h-full max-w-[76%] flex-col justify-center gap-2 px-4 sm:max-w-[56%] sm:gap-3 sm:px-8">
          <span className="hidden w-fit items-center gap-1.5 rounded-sm bg-brand px-2 py-1 text-[10px] font-extrabold uppercase tracking-[0.08em] text-ink sm:flex">
            <Icon name="globe" size={12} />
            {slide.kicker}
          </span>
          <h1 className="text-xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-3xl lg:text-4xl">
            {slide.title}
            <br />
            <span className="text-brand">{slide.accent}</span>
          </h1>
          <p className="hidden max-w-[34ch] text-sm leading-relaxed text-white/85 sm:block">
            {slide.text}
          </p>
          <div className="pt-1">
            <ButtonLink
              href="/rayons"
              size="sm"
              className="whitespace-nowrap bg-brand text-ink hover:bg-brand-light"
            >
              Découvrir les créations
              <Icon name="arrow" size={16} />
            </ButtonLink>
          </div>
        </div>

        <div className="absolute bottom-1 left-1/2 flex -translate-x-1/2 items-center">
          {HERO_SLIDES.map((entry, position) => (
            <button
              key={entry.image}
              type="button"
              onClick={() => setIndex(position)}
              aria-label={`Visuel ${position + 1} sur ${HERO_SLIDES.length}`}
              aria-current={position === index ? "true" : undefined}
              className="group grid h-11 w-8 place-items-center"
            >
              <span
                aria-hidden="true"
                className={cn(
                  "block h-2 rounded-full transition-all duration-300",
                  position === index
                    ? "w-6 bg-brand"
                    : "w-2 bg-white/60 group-hover:bg-white",
                )}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
