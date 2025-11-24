import { ReactNode, useState } from "react";
import CarouselButton from "./CarouselButton";
import CarouselSlide, { CarouselSlideProps } from "./CarouselSlide";

type Slide = {
  imgUrl?: string;
  description?: string;
  attribution?: ReactNode;
};

export type CarouselProps = {
  slides: Slide[];
  DefaultImgComponent?: CarouselSlideProps["ImgComponent"];
  defaultImgHeight?: CarouselSlideProps["imgHeight"];
};

const Carousel = ({
  slides,
  DefaultImgComponent,
  defaultImgHeight,
}: CarouselProps) => {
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
      <CarouselSlide
        ImgComponent={DefaultImgComponent}
        imgHeight={defaultImgHeight}
        {...slides?.[slideNo]}
      />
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
