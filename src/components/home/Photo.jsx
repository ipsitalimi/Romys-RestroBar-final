import { Image } from "@/components/ui/image";
import { cn } from "@/lib/utils";

/**
 * An editorial photograph, cropped to the box it is given.
 */
export default function Photo({ src, alt, className, focalPointX, focalPointY }) {
  return (
    <div className={cn("relative overflow-hidden bg-[#183B27]/5", className)}>
      <Image
        src={src}
        alt={alt}
        fittingType="fill"
        focalPointX={focalPointX}
        focalPointY={focalPointY}
        className="absolute inset-0 h-full w-full"
      />
    </div>
  );
}