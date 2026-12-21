"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Page motion for the Paraíso homepage. Elements opt in with data attributes:
//   data-hero-line / data-hero-fade  hero entrance
//   data-sticker="depth"             pops in, floats, drifts with the pointer
//   data-hero-photo / -img           food photo: joins the entrance, drifts on scroll
//   data-ticker                      marquee that speeds up with scroll velocity
//   data-words                       children reveal word by word on scroll
//   data-heart                       heartbeat loop
//   data-cards                       children land like stickers being slapped down
//   data-rise                        children rise in on scroll
// Everything is skipped under prefers-reduced-motion; the page is complete without it.
export function Motion({ children }: { children: React.ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(scope);
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Hero entrance. Lift the CSS guard first so the tweens start from visible.
        document.documentElement.classList.remove("motion-pending");
        const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
        intro
          .from(q("[data-hero-fade='header']"), { autoAlpha: 0, y: -16, duration: 0.6 })
          .from(
            q("[data-hero-line]"),
            { autoAlpha: 0, yPercent: 40, rotate: -3, duration: 0.9, stagger: 0.12 },
            0.1,
          )
          .from(q("[data-hero-fade='kicker']"), { autoAlpha: 0, y: 12, duration: 0.6 }, 0.55)
          .from(
            q("[data-sticker]"),
            {
              autoAlpha: 0,
              scale: 0.2,
              rotate: -40,
              duration: 0.7,
              ease: "back.out(2.2)",
              stagger: 0.09,
            },
            0.6,
          );

        // Stickers keep breathing after they land.
        q("[data-sticker]").forEach((el, i) => {
          gsap.to(el, {
            y: i % 2 ? 7 : -7,
            rotate: i % 2 ? -4 : 4,
            duration: 2.4 + i * 0.35,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
            delay: 1.4,
          });
        });

        // Banner photo drifts slower than the page.
        // Food photo: dealt onto the table with the hero, the image inside settles
        // from a close-up out to the whole plate.
        const photo = q("[data-hero-photo]");
        const photoImg = q("[data-hero-photo-img]");
        intro
          .from(
            photo,
            { autoAlpha: 0, y: 90, rotate: 4, scale: 0.92, duration: 1.1, ease: "power3.out" },
            0.35,
          )
          .fromTo(
            photoImg,
            { scale: 1.35 },
            { scale: 1.06, duration: 1.8, ease: "power2.out" },
            0.35,
          );

        // Then, on scroll, the card straightens a touch and the plate drifts inside
        // its frame. Kept small: the 1.06 scale leaves just enough room.
        // The tilt goes on the inner frame so it never fights the entrance tween.
        photo.forEach((card) => {
          const scroll = () => ({ trigger: card, start: "top 70%", end: "bottom top", scrub: 0.6 });
          gsap.fromTo(
            card.firstElementChild,
            { rotate: 0 },
            { rotate: 1.5, ease: "none", scrollTrigger: scroll() },
          );
          gsap.fromTo(
            photoImg,
            { yPercent: -2.5 },
            { yPercent: 2.5, ease: "none", immediateRender: false, scrollTrigger: scroll() },
          );
        });

        // Ticker: steady crawl that rushes when the page is scrolled fast.
        q("[data-ticker]").forEach((track) => {
          const loop = gsap.to(track, { xPercent: -50, ease: "none", duration: 40, repeat: -1 });
          const settle = gsap.quickTo(loop, "timeScale", { duration: 0.8, ease: "power2.out" });
          ScrollTrigger.create({
            onUpdate: (self) => {
              const boost = gsap.utils.clamp(1, 8, 1 + Math.abs(self.getVelocity()) / 300);
              loop.timeScale(boost);
              settle(1);
            },
          });
        });

        // Manifesto, word by word.
        q("[data-words]").forEach((line) => {
          gsap.from(line.children, {
            autoAlpha: 0.12,
            y: 18,
            duration: 0.5,
            ease: "power2.out",
            stagger: 0.06,
            scrollTrigger: { trigger: line, start: "top 80%" },
          });
        });

        // Winged heart: two quick beats, then a rest.
        gsap
          .timeline({ repeat: -1, repeatDelay: 1.6 })
          .to(q("[data-heart]"), { scale: 1.14, duration: 0.14, ease: "power2.out" })
          .to(q("[data-heart]"), { scale: 1, duration: 0.2, ease: "power2.in" })
          .to(q("[data-heart]"), { scale: 1.1, duration: 0.14, ease: "power2.out" })
          .to(q("[data-heart]"), { scale: 1, duration: 0.3, ease: "power2.in" });

        // Menu cards get slapped onto the page.
        q("[data-cards]").forEach((grid) => {
          gsap.from(grid.children, {
            autoAlpha: 0,
            scale: 1.25,
            rotate: (i) => (i % 2 ? 9 : -9),
            y: -30,
            duration: 0.55,
            ease: "back.out(1.8)",
            stagger: 0.14,
            scrollTrigger: { trigger: grid, start: "top 75%" },
          });
        });

        q("[data-rise]").forEach((group) => {
          gsap.from(group.children, {
            autoAlpha: 0,
            y: 28,
            duration: 0.6,
            ease: "power3.out",
            stagger: 0.08,
            scrollTrigger: { trigger: group, start: "top 85%" },
          });
        });
      });

      // Pointer drift for the hero stickers, only with a mouse and motion allowed.
      mm.add("(prefers-reduced-motion: no-preference) and (pointer: fine)", () => {
        const movers = q("[data-sticker]").map((el) => {
          const depth = Number(el.getAttribute("data-sticker")) || 1;
          return {
            depth,
            x: gsap.quickTo(el, "x", { duration: 0.9, ease: "power3.out" }),
            // Separate from the floating y tween, which owns "y".
            yy: gsap.quickTo(el, "marginTop", { duration: 0.9, ease: "power3.out" }),
          };
        });
        const onMove = (e: PointerEvent) => {
          const dx = e.clientX / window.innerWidth - 0.5;
          const dy = e.clientY / window.innerHeight - 0.5;
          for (const m of movers) {
            m.x(dx * 24 * m.depth);
            m.yy(dy * 18 * m.depth);
          }
        };
        window.addEventListener("pointermove", onMove);
        return () => window.removeEventListener("pointermove", onMove);
      });
    },
    { scope },
  );

  return <div ref={scope}>{children}</div>;
}
