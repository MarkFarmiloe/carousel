import { ReactNode, useState } from "react";
import CarouselButton from "./CarouselButton";
import CarouselSlide from "./CarouselSlide";

type Slide = {
  imgUrl?: string;
  description?: string;
  attribution?: ReactNode;
};

const Carousel = ({ slides }: { slides?: Slide[] }) => {
  const [slideNo, setSlideNo] = useState(0);
  const moveNext = () => {
    if (!slides) return;
    setSlideNo((i) => (i + 1) % slides.length);
  };
  const movePrev = () => {
    if (!slides) return;
    setSlideNo((i) => (i + slides.length - 1) % slides.length);
  };
  return (
    <div data-testid="carousel">
      <CarouselSlide {...slides?.[slideNo]} />
      <CarouselButton data-testid="prev-button" onClick={movePrev}>
        Prev
      </CarouselButton>
      <CarouselButton data-testid="next-button" onClick={moveNext}>
        Next
      </CarouselButton>
    </div>
  );
};

export default Carousel;
