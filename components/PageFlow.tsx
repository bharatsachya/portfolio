"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

/* one continuous flow across the site's three routes — wheel/swipe
   chains between them once you've scrolled to a page's edge, wrapping
   with no limit in either direction */
const ROUTES = ["/", "/projects", "/work"];
const ANIM_MS = 650;
const EDGE_HOLD_MS = 1000;
const DESKTOP_QUERY = "(min-width: 769px)"; // complement of the 768px mobile breakpoint

type SlideCustom = { dir: number; axis: "x" | "y" };

const slideVariants = {
  enter: ({ dir, axis }: SlideCustom) => ({
    opacity: 0,
    x: axis === "x" ? `${dir > 0 ? 100 : -100}%` : 0,
    y: axis === "y" ? (dir > 0 ? 56 : -56) : 0,
  }),
  center: { opacity: 1, x: 0, y: 0 },
  exit: ({ dir, axis }: SlideCustom) => ({
    opacity: 0,
    x: axis === "x" ? `${dir > 0 ? -100 : 100}%` : 0,
    y: axis === "y" ? (dir > 0 ? -56 : 56) : 0,
  }),
};

function ScrollCue({ isDesktop }: { isDesktop: boolean }) {
  return (
    <motion.div
      className="scroll-cue"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      aria-hidden
    >
      <span>{isDesktop ? "Scroll for more" : "Swipe for more"}</span>
      <span className={isDesktop ? "cue-icon cue-down" : "cue-icon cue-side"}>
        {isDesktop ? "↓" : "→"}
      </span>
    </motion.div>
  );
}

export function PageFlow({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();

  const index = Math.max(ROUTES.indexOf(pathname), 0);

  const [direction, setDirection] = useState(1);
  const [isDesktop, setIsDesktop] = useState(true);
  const [nearTop, setNearTop] = useState(true);

  const indexRef = useRef(index);
  const prevIndexRef = useRef(index);
  const intentionalDirRef = useRef<number | null>(null);
  const isDesktopRef = useRef(isDesktop);
  const animatingRef = useRef(false);
  const slideRef = useRef<HTMLDivElement | null>(null);
  const edgeTimerRef = useRef<number | null>(null);
  const pendingDirRef = useRef<number | null>(null);

  /* AnimatePresence keeps the exiting slide mounted during its exit
     animation, so both old and new slides briefly share this ref prop —
     the old one's unmount-cleanup would null it out from under the new
     one. Ignore that null so the ref always tracks the current slide. */
  const attachSlideRef = useCallback((node: HTMLDivElement | null) => {
    if (node) slideRef.current = node;
  }, []);

  /* route (pathname) is the source of truth for which section is showing;
     this reacts to ANY change — gesture-driven or a plain nav-link click —
     and derives the transition direction accordingly */
  useEffect(() => {
    if (index !== prevIndexRef.current) {
      const dir = intentionalDirRef.current ?? (index > prevIndexRef.current ? 1 : -1);
      setDirection(dir);
      intentionalDirRef.current = null;
      prevIndexRef.current = index;
    }
    indexRef.current = index;
    setNearTop(true);
    pendingDirRef.current = null;
    if (edgeTimerRef.current !== null) {
      window.clearTimeout(edgeTimerRef.current);
      edgeTimerRef.current = null;
    }
  }, [index]);

  useEffect(() => {
    isDesktopRef.current = isDesktop;
  }, [isDesktop]);

  /* desktop sidebar vs mobile tab bar, mirrors the CSS breakpoint */
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_QUERY);
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const goTo = useCallback(
    (next: number, dir: number) => {
      if (animatingRef.current || next === indexRef.current) return;
      animatingRef.current = true;
      intentionalDirRef.current = dir;
      router.push(ROUTES[next]);
      window.setTimeout(() => {
        animatingRef.current = false;
      }, ANIM_MS);
    },
    [router],
  );

  /* relative step for wheel/keyboard/swipe chaining — wraps with no
     limit, so the last route flows back into the first and vice versa */
  const stepBy = useCallback(
    (delta: number) => {
      const next = (indexRef.current + delta + ROUTES.length) % ROUTES.length;
      goTo(next, delta > 0 ? 1 : -1);
    },
    [goTo],
  );

  const cancelPendingStep = useCallback(() => {
    pendingDirRef.current = null;
    if (edgeTimerRef.current !== null) {
      window.clearTimeout(edgeTimerRef.current);
      edgeTimerRef.current = null;
    }
  }, []);

  /* require a brief hold at the page edge before chaining, so a single
     scroll tick that merely reaches the edge doesn't fire an instant jump */
  const scheduleStep = useCallback(
    (delta: number) => {
      if (pendingDirRef.current === delta) return;
      cancelPendingStep();
      pendingDirRef.current = delta;
      edgeTimerRef.current = window.setTimeout(() => {
        edgeTimerRef.current = null;
        pendingDirRef.current = null;
        stepBy(delta);
      }, EDGE_HOLD_MS);
    },
    [cancelPendingStep, stepBy],
  );

  /* desktop: wheel scrolls a page normally; only chains to the next/
     previous route once you've hit its bottom/top edge */
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (!isDesktopRef.current) return;
      if (Math.abs(e.deltaY) < 12 || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      const el = slideRef.current;
      if (!el) return;
      const atBottom = el.scrollHeight - el.clientHeight - el.scrollTop <= 1;
      const atTop = el.scrollTop <= 0;
      if (e.deltaY > 0 && atBottom) {
        e.preventDefault();
        scheduleStep(1);
      } else if (e.deltaY < 0 && atTop) {
        e.preventDefault();
        scheduleStep(-1);
      } else {
        cancelPendingStep();
      }
    };
    window.addEventListener("wheel", onWheel, { passive: false });
    return () => window.removeEventListener("wheel", onWheel);
  }, [scheduleStep, cancelPendingStep]);

  /* keyboard mirrors the wheel: scroll first, hold at the edge, chain;
     arrow keys left/right always chain instantly, since they have no
     scroll meaning here */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = slideRef.current;
      if (e.key === "ArrowDown" || e.key === "PageDown") {
        e.preventDefault();
        const atBottom = !el || el.scrollHeight - el.clientHeight - el.scrollTop <= 1;
        if (atBottom) scheduleStep(1);
        else el.scrollBy({ top: el.clientHeight * 0.8, behavior: "smooth" });
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        const atTop = !el || el.scrollTop <= 0;
        if (atTop) scheduleStep(-1);
        else el.scrollBy({ top: -el.clientHeight * 0.8, behavior: "smooth" });
      } else if (e.key === "ArrowRight") {
        stepBy(1);
      } else if (e.key === "ArrowLeft") {
        stepBy(-1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [stepBy, scheduleStep]);

  /* mobile: swipe left/right chains routes, vertical touch still scrolls overflow */
  useEffect(() => {
    let startX = 0;
    let startY = 0;
    let tracking = false;

    const onStart = (e: TouchEvent) => {
      if (isDesktopRef.current) return;
      const t = e.touches[0];
      startX = t.clientX;
      startY = t.clientY;
      tracking = true;
    };
    const onMove = (e: TouchEvent) => {
      if (!tracking || isDesktopRef.current) return;
      const t = e.touches[0];
      if (Math.abs(t.clientX - startX) > Math.abs(t.clientY - startY)) {
        e.preventDefault();
      }
    };
    const onEnd = (e: TouchEvent) => {
      if (!tracking || isDesktopRef.current) return;
      tracking = false;
      const t = e.changedTouches[0];
      const dx = t.clientX - startX;
      const dy = t.clientY - startY;
      if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        stepBy(dx < 0 ? 1 : -1);
      }
    };

    window.addEventListener("touchstart", onStart, { passive: true });
    window.addEventListener("touchmove", onMove, { passive: false });
    window.addEventListener("touchend", onEnd);
    return () => {
      window.removeEventListener("touchstart", onStart);
      window.removeEventListener("touchmove", onMove);
      window.removeEventListener("touchend", onEnd);
    };
  }, [stepBy]);

  const custom: SlideCustom = { dir: direction, axis: isDesktop ? "y" : "x" };
  const transition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.6, ease: [0.22, 0.61, 0.36, 1] as const };

  return (
    <div className="shell">
      <div className="slide-viewport">
        <AnimatePresence custom={custom} initial={false}>
          <motion.div
            key={pathname}
            ref={attachSlideRef}
            className="main-content slide"
            custom={custom}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={transition}
            onScroll={(e) => setNearTop(e.currentTarget.scrollTop <= 24)}
          >
            {children}
          </motion.div>
        </AnimatePresence>

        <AnimatePresence>
          {nearTop && <ScrollCue key="cue" isDesktop={isDesktop} />}
        </AnimatePresence>
      </div>
    </div>
  );
}
