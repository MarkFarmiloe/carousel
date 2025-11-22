import { ComponentPropsWithRef, ReactNode } from "react";

const CarouselSlide = ({
  attribution,
  description,
  imgUrl,
  ...rest
}: {
  attribution?: ReactNode;
  description?: string;
  imgUrl?: string;
} & ComponentPropsWithRef<"figure">) => (
  <figure {...rest}>
    <img src={imgUrl} />
    <figcaption data-testid="caption">
      <strong>{description}</strong> {attribution}
    </figcaption>
  </figure>
);

export default CarouselSlide;
