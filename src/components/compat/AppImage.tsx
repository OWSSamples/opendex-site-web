import type { ImgHTMLAttributes } from "react";

type AppImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  fill?: boolean;
  priority?: boolean;
};

export function AppImage({
  src,
  alt,
  width,
  height,
  fill,
  priority,
  className,
  style,
  loading,
  ...props
}: AppImageProps) {
  const imageStyle = fill
    ? {
        position: "absolute" as const,
        inset: 0,
        width: "100%",
        height: "100%",
        ...style,
      }
    : style;

  return (
    <img
      src={src}
      alt={alt}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      className={className}
      style={imageStyle}
      loading={priority ? "eager" : loading ?? "lazy"}
      decoding={priority ? "sync" : "async"}
      {...props}
    />
  );
}

export default AppImage;
