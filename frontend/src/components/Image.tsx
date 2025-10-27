import styled from "styled-components";

type ImageProps = {
  src: string;
  alt: string;
  width: number | string;
  height: number | string;
  borderRadius?: number;
};

const ImageConteriner = styled.img`
  width: ${({ width }) => width};
  height: ${({ width }) => width};
  src: ${({ src }) => src};
  alt: ${({ alt }) => alt};
`;

const Image = (props: ImageProps) => {
  const { src, alt, width, height, borderRadius } = props;
  return (
    <ImageConteriner
      src={src}
      alt={alt}
      width={width}
      height={height}
      style={{ borderRadius: borderRadius ? `${borderRadius}px` : undefined }}
    />
  );
};

export default Image;
