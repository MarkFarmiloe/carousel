import { useState } from "react";

export const useSlideIndex = (
  slides?: unknown[],
  slideIndexProp?: number,
  onSlideIndexChange?: (newSlideIndex: number) => void
) => {
  const [slideIndexState, setSlideIndexState] = useState(0);
  const slideIndex = slideIndexProp ?? slideIndexState;

  const decrement = (length: number) => (i: number) =>
    (i + length - 1) % length;
  const increment = (length: number) => (i: number) => (i + 1) % length;

  const decrementSlideIndex = () => {
    if (!slides) return;
    if (onSlideIndexChange) {
      onSlideIndexChange(decrement(slides.length)(slideIndex));
    } else {
      setSlideIndexState(decrement(slides.length));
    }
  };
  const incrementSlideIndex = () => {
    if (!slides) return;
    if (onSlideIndexChange) {
      onSlideIndexChange(increment(slides.length)(slideIndex));
    } else {
      setSlideIndexState(increment(slides.length));
    }
  };

  return [slideIndex, decrementSlideIndex, incrementSlideIndex] as const;
};
