import ReactFastMarquee from "react-fast-marquee";

const Marquee = ReactFastMarquee.default ?? ReactFastMarquee;

export function MarqueeLogo({ elements }) {
  return (
    <Marquee
      autoFill
      gradient={false}
      speed={50}
      className="bg-[#3333ff] py-4 sm:py-5 lg:py-6"
    >
      {elements.map(({ id, image, alt }) => (
        <img key={id} src={image} alt={alt} className="mx-6 h-8 w-auto" />
      ))}
    </Marquee>
  );
}
