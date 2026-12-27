"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { ReactNode } from "react";
import {
  skillCodeExamples,
  skillInterviewDetails,
} from "@/lib/skill-interview-details";

type SkillTooltipProps = {
  skill: string;
  tooltipId: string;
  triggerClassName: string;
  children: ReactNode;
};

type PopupPosition = {
  left: number;
  top: number;
};

export function SkillTooltip({
  skill,
  tooltipId,
  triggerClassName,
  children,
}: SkillTooltipProps) {
  const details = skillInterviewDetails[skill];
  const triggerRef = useRef<HTMLButtonElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const suppressFocusOpenRef = useRef(false);
  const [isOpen, setIsOpen] = useState(false);
  const [position, setPosition] = useState<PopupPosition | null>(null);

  const isWithinPopup = (target: EventTarget | null) =>
    target instanceof Node && Boolean(popupRef.current?.contains(target));

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const closePopup = useCallback(() => {
    clearTimeout(closeTimerRef.current ?? undefined);
    closeTimerRef.current = null;
    setIsOpen(false);
    setPosition(null);
  }, []);

  const updatePosition = useCallback(() => {
    const trigger = triggerRef.current;
    const popup = popupRef.current;
    if (!trigger || !popup) return;

    const triggerRect = trigger.getBoundingClientRect();
    const popupRect = popup.getBoundingClientRect();
    const margin = 16;
    const gap = 8;
    const rightPosition = triggerRect.right + gap;
    const leftPosition = triggerRect.left - popupRect.width - gap;
    const fitsRight =
      rightPosition + popupRect.width <= window.innerWidth - margin;
    const fitsLeft = leftPosition >= margin;

    let left: number;
    let top: number;
    if (fitsRight || fitsLeft) {
      left = fitsRight ? rightPosition : leftPosition;
      top = triggerRect.top + (triggerRect.height - popupRect.height) / 2;
    } else {
      left = Math.max(
        margin,
        Math.min(triggerRect.left, window.innerWidth - popupRect.width - margin),
      );
      const hasRoomAbove = triggerRect.top >= popupRect.height + gap + margin;
      top = hasRoomAbove
        ? triggerRect.top - popupRect.height - gap
        : triggerRect.bottom + gap;
    }

    setPosition({
      left,
      top: Math.max(
        margin,
        Math.min(top, window.innerHeight - popupRect.height - margin),
      ),
    });
  }, []);

  const scheduleClose = () => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      const activeElement = document.activeElement;
      if (
        activeElement !== triggerRef.current &&
        !popupRef.current?.contains(activeElement)
      ) {
        closePopup();
      }
    }, 180);
  };

  useEffect(() => {
    if (!isOpen) return;

    updatePosition();
    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closePopup();
        suppressFocusOpenRef.current = true;
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [closePopup, isOpen, updatePosition]);

  useEffect(
    () => () => {
      clearTimeout(closeTimerRef.current ?? undefined);
    },
    [],
  );

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-controls={tooltipId}
        className={triggerClassName}
        onPointerEnter={() => {
          clearCloseTimer();
          setIsOpen(true);
        }}
        onPointerLeave={scheduleClose}
        onFocus={() => {
          clearCloseTimer();
          if (suppressFocusOpenRef.current) {
            suppressFocusOpenRef.current = false;
            return;
          }
          setIsOpen(true);
        }}
        onBlur={(event) => {
          if (!isWithinPopup(event.relatedTarget)) {
            scheduleClose();
          }
        }}
      >
        {children}
      </button>
      {isOpen &&
        createPortal(
          <div
            ref={popupRef}
            id={tooltipId}
            role="dialog"
            aria-label={`${skill} interview preparation`}
            onPointerEnter={clearCloseTimer}
            onPointerLeave={scheduleClose}
            onBlurCapture={(event) => {
              if (
                !isWithinPopup(event.relatedTarget) &&
                event.relatedTarget !== triggerRef.current
              ) {
                scheduleClose();
              }
            }}
            className="fixed z-[100] max-h-[min(70vh,24rem)] w-80 max-w-[calc(100vw-2rem)] overflow-y-auto rounded-xl border border-cyan-500/30 bg-white p-4 text-xs leading-relaxed text-ink shadow-2xl dark:bg-ink-slate dark:text-paper"
            style={{
              left: position?.left ?? -10000,
              top: position?.top ?? -10000,
              visibility: position ? "visible" : "hidden",
            }}
          >
            <h2 className="mb-3 font-display text-base font-semibold">
              {skill}
            </h2>
            <div className="space-y-3">
              <p>
                <span className="font-semibold">Definition:</span>{" "}
                {details.definition}
              </p>
              <p>
                <span className="font-semibold">Example:</span>{" "}
                {details.example}
              </p>
              <pre className="overflow-x-auto rounded-md bg-ink/5 p-2 font-mono text-[11px] dark:bg-white/5">
                <code>{skillCodeExamples[skill]}</code>
              </pre>
              <p>
                <span className="font-semibold">Interview focus:</span>{" "}
                {details.interviewFocus}
              </p>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
