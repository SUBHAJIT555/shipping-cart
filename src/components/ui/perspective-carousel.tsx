"use client";

import * as React from "react";
import Link from "next/link";
import { motion, type Transition } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface PerspectiveCarouselItem {
  src: string;
  title: string;
  alt?: string;
  href?: string;
}

export interface PerspectiveCarouselProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  items: PerspectiveCarouselItem[];
  activeIndex?: number;
  defaultActiveIndex?: number;
  onActiveIndexChange?: (index: number) => void;
  loop?: boolean;
  slideWidth?: number;
  rotationStep?: number;
  inactiveScale?: number;
  transition?: Transition;
  showControls?: boolean;
  showDots?: boolean;
  showSlideLabels?: boolean;
  viewportClassName?: string;
  controlsWrapperClassName?: string;
  slideClassName?: string;
  imageClassName?: string;
  labelClassName?: string;
  controlsClassName?: string;
}

const DEFAULT_TRANSITION: Transition = {
  type: "spring",
  bounce: 0.14,
  duration: 0.9,
};

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

export function PerspectiveCarousel({
  items,
  activeIndex,
  defaultActiveIndex = 0,
  onActiveIndexChange,
  loop = false,
  slideWidth = 200,
  rotationStep = 60,
  inactiveScale = 0.85,
  transition = DEFAULT_TRANSITION,
  showControls = true,
  showDots = true,
  showSlideLabels = true,
  viewportClassName,
  controlsWrapperClassName,
  slideClassName,
  imageClassName,
  labelClassName,
  controlsClassName,
  className,
  onKeyDown,
  tabIndex,
  ...props
}: PerspectiveCarouselProps) {
  const maxIndex = Math.max(0, items.length - 1);
  const [uncontrolledIndex, setUncontrolledIndex] = React.useState(() =>
    clamp(defaultActiveIndex, 0, maxIndex)
  );
  const currentIndex = clamp(activeIndex ?? uncontrolledIndex, 0, maxIndex);
  const safeSlideWidth = Math.max(96, slideWidth);
  const safeInactiveScale = clamp(inactiveScale, 0.5, 1);

  const selectSlide = React.useCallback(
    (nextIndex: number) => {
      if (!items.length) {
        return;
      }

      const resolvedIndex = loop
        ? (nextIndex + items.length) % items.length
        : clamp(nextIndex, 0, maxIndex);

      if (activeIndex === undefined) {
        setUncontrolledIndex(resolvedIndex);
      }

      onActiveIndexChange?.(resolvedIndex);
    },
    [activeIndex, items.length, loop, maxIndex, onActiveIndexChange]
  );

  const handleSlideClick = (index: number, isActive: boolean) => {
    if (!isActive) {
      selectSlide(index);
    }
  };

  if (!items.length) {
    return null;
  }

  const isPreviousDisabled = !loop && currentIndex === 0;
  const isNextDisabled = !loop && currentIndex === maxIndex;

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event);

    if (event.defaultPrevented) {
      return;
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      selectSlide(currentIndex - 1);
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      selectSlide(currentIndex + 1);
    }
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Perspective image carousel"
      tabIndex={tabIndex ?? 0}
      onKeyDown={handleKeyDown}
      className={cn(
        "relative isolate flex h-full w-full flex-col overflow-hidden",
        className
      )}
      {...props}
    >
      <div
        className={cn("relative min-h-0 flex-1 overflow-hidden", viewportClassName)}
      >
        <div className="swiss-perspective-carousel__stage">
          <div
            className="swiss-perspective-carousel__anchor"
            style={{ perspective: "1200px" }}
          >
            <motion.div
              className="swiss-perspective-carousel__track flex items-center"
              animate={{ x: -(currentIndex * safeSlideWidth + safeSlideWidth / 2) }}
              transition={transition}
            >
          {items.map((item, index) => {
            const isActive = currentIndex === index;

            return (
              <div
                key={`${item.src}-${index}`}
                className="shrink-0"
                style={{ width: safeSlideWidth, perspective: "1200px" }}
              >
                <motion.div
                  className={cn(
                    "swiss-perspective-carousel__slide flex w-full flex-col items-center will-change-transform",
                    showSlideLabels && "gap-3",
                    slideClassName
                  )}
                  animate={{
                    rotateY: (currentIndex - index) * rotationStep,
                    scale: isActive ? 1 : safeInactiveScale,
                  }}
                  transition={transition}
                  style={{
                    transformStyle: "preserve-3d",
                    transformOrigin: "center center",
                  }}
                >
                  {isActive && item.href ? (
                    <Link
                      href={item.href}
                      aria-label={`Browse ${item.title}`}
                      className="swiss-perspective-carousel__card aspect-[3/4] w-full cursor-pointer"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.src}
                        alt={item.alt ?? item.title}
                        draggable={false}
                        className={cn(
                          "h-full w-full select-none object-cover",
                          imageClassName
                        )}
                      />
                    </Link>
                  ) : (
                    <button
                      type="button"
                      aria-label={`Show ${item.title}`}
                      aria-current={isActive ? "true" : undefined}
                      className="swiss-perspective-carousel__card aspect-[3/4] w-full cursor-pointer"
                      onClick={() => handleSlideClick(index, isActive)}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.src}
                        alt={item.alt ?? item.title}
                        draggable={false}
                        className={cn(
                          "h-full w-full select-none object-cover",
                          imageClassName
                        )}
                      />
                    </button>
                  )}

                  {showSlideLabels && (
                    <motion.p
                      className={cn("whitespace-nowrap text-sm", labelClassName)}
                      animate={{
                        filter: isActive ? "blur(0px)" : "blur(2px)",
                        opacity: isActive ? 1 : 0,
                        height: isActive ? "auto" : 0,
                        marginTop: isActive ? undefined : 0,
                      }}
                      transition={transition}
                    >
                      {item.title}
                    </motion.p>
                  )}
                </motion.div>
              </div>
            );
          })}
            </motion.div>
          </div>
        </div>
      </div>

      {showControls && (
        <div className={cn("shrink-0", controlsWrapperClassName)}>
          <div
            className={cn(
              "mx-auto flex w-fit max-w-full items-center justify-center gap-0",
              controlsClassName
            )}
          >
            <button
              type="button"
              aria-label="Show previous slide"
              disabled={isPreviousDisabled}
              className="swiss-perspective-carousel__control"
              onClick={() => selectSlide(currentIndex - 1)}
            >
              <ChevronLeft className="size-4" />
            </button>

            {showDots && (
              <div className="swiss-perspective-carousel__dots">
                {items.map((item, index) => (
                  <button
                    key={`${item.title}-${index}`}
                    type="button"
                    aria-label={`Show slide ${index + 1}: ${item.title}`}
                    aria-current={currentIndex === index ? "true" : undefined}
                    className={cn(
                      "swiss-perspective-carousel__dot",
                      currentIndex === index && "is-active"
                    )}
                    onClick={() => selectSlide(index)}
                  />
                ))}
              </div>
            )}

            <button
              type="button"
              aria-label="Show next slide"
              disabled={isNextDisabled}
              className="swiss-perspective-carousel__control"
              onClick={() => selectSlide(currentIndex + 1)}
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default PerspectiveCarousel;
