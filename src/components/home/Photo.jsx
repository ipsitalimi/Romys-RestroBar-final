import { Image } from "@/components/ui/image";
import { cn } from "@/lib/utils";

/**
 * A complete editorial photograph asset. The generated images already contain
 * their own fine ivory Victorian frame, so always contain the full artwork:
 * never crop, stretch, or cover the frame.
 */
export default function Photo({ src, alt, className }) {
  return (
    <div className={cn("relative overflow-visible bg-transparent", className)}>
      <Image
        src={src}
        alt={alt}
        fittingType="fit"
        className="block h-full w-full object-contain"
      />
    </div>
  );
}
