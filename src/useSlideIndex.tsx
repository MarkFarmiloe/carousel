import { useState } from "react";
import { useTimeout } from "./useTimeout";

export const useSlideIndex = (
  slides?: unknown[],
  slideIndexProp?: number,
  onSlideIndexChange?: (newSlideIndex: number) => void,
  autoAdvanceInterval?: number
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

  useTimeout(autoAdvanceInterval, incrementSlideIndex);

  return [slideIndex, decrementSlideIndex, incrementSlideIndex] as const;
};
