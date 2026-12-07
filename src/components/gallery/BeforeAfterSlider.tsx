"use client";

import { useCallback, useId, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PlaceholderBadge } from "@/components/ui/PlaceholderBadge";

type Props = {
  before: string;
  after: string;
  beforeAlt: string;
  afterAlt: string;
  /** Accessible name of the slider, e.g. "Before and after comparison, Rhinoplasty". */
  label: string;
  /** Shows the "not a patient result" marker. Keep true until real, consented photos are used. */
  placeholder?: boolean;
  sizes?: string;
  className?: string;
};

const clamp = (n: number) => Math.min(100, Math.max(0, n));

export function BeforeAfterSlider({
  before,
  after,
  beforeAlt,
  afterAlt,
  label,
  placeholder = true,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  className = "",
}: Props) {
  const t = useTranslations();
  const [position, setPosition] = useState(50);
  const [dragging, setDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const handleRef = useRef<HTMLDivElement>(null);
  const hintId = useId();

  const updateFromClientX = useCallback((clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    setPosition(clamp(((clientX - rect.left) / rect.width) * 100));
  }, []);

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
    updateFromClientX(event.clientX);
    handleRef.current?.focus({ preventScroll: true });
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!dragging) return;
    updateFromClientX(event.clientX);
  }

  function endDrag(event: PointerEvent<HTMLDivElement>) {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    setDragging(false);
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const step = event.shiftKey ? 10 : 5;
    const next: Record<string, number> = {
      ArrowLeft: position - step,
      ArrowDown: position - step,
      ArrowRight: position + step,
      ArrowUp: position + step,
      PageDown: position - 20,
      PageUp: position + 20,
      Home: 0,
      End: 100,
    };
    if (event.key in next) {
      event.preventDefault();
      setPosition(clamp(next[event.key]));
    }
  }

  const rounded = Math.round(position);

  return (
    <div className={className}>
      <div
        ref={containerRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className={`relative aspect-[4/5] select-none overflow-hidden bg-mist touch-pan-y ${
          dragging ? "cursor-grabbing" : "cursor-ew-resize"
        }`}
      >
        {/* After (base layer) */}
        <Image src={after} alt={afterAlt} fill unoptimized sizes={sizes} draggable={false} className="object-cover" />

        {/* Before (clipped layer) */}
        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <Image src={before} alt={beforeAlt} fill unoptimized sizes={sizes} draggable={false} className="object-cover" />
        </div>

        {/* Labels */}
        <span
          aria-hidden
          className="pointer-events-none absolute top-4 left-4 bg-charcoal/85 px-3 py-1.5 text-[0.625rem] font-medium uppercase tracking-[0.2em] text-white transition-opacity duration-300"
          style={{ opacity: position < 12 ? 0 : 1 }}
        >
          {t("results.before")}
        </span>
        <span
          aria-hidden
          className="pointer-events-none absolute top-4 right-4 bg-white/90 px-3 py-1.5 text-[0.625rem] font-medium uppercase tracking-[0.2em] text-charcoal transition-opacity duration-300"
          style={{ opacity: position > 88 ? 0 : 1 }}
        >
          {t("results.after")}
        </span>

        {/* Divider + handle */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 w-px -translate-x-1/2 bg-white shadow-[0_0_0_0.5px_rgba(34,38,41,0.15)]"
          style={{ left: `${position}%` }}
        />
        <div
          ref={handleRef}
          role="slider"
          tabIndex={0}
          aria-label={label}
          aria-describedby={hintId}
          aria-orientation="horizontal"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={rounded}
          aria-valuetext={`${t("results.before")} ${rounded}% · ${t("results.after")} ${100 - rounded}%`}
          onKeyDown={onKeyDown}
          className={`absolute top-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/70 bg-white/85 text-charcoal shadow-[0_8px_30px_rgba(34,38,41,0.12)] backdrop-blur-sm transition-transform duration-300 ease-editorial focus-visible:outline-offset-2 ${
            dragging ? "scale-90" : "hover:scale-105"
          }`}
          style={{ left: `${position}%` }}
        >
          <ChevronLeft aria-hidden className="-mr-1 size-4" strokeWidth={1.25} />
          <ChevronRight aria-hidden className="-ml-1 size-4" strokeWidth={1.25} />
        </div>

        {placeholder ? (
          <PlaceholderBadge
            label={t("common.notPatientResult")}
            className="pointer-events-none absolute right-4 bottom-4 left-4 justify-center sm:right-auto"
          />
        ) : null}
      </div>
      <p id={hintId} className="sr-only">
        {t("results.sliderHint")}
      </p>
    </div>
  );
}
