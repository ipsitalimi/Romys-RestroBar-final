import { motion, useReducedMotion } from "framer-motion";
import { Image } from "@/components/ui/image";
import { HERO_COLLAGE, WORDMARK } from "@/lib/assets";

const COLLAGE_ALT =
  "The bougainvillea-framed entrance to Romy's, a blue, a green and a pink cocktail, a plate of grilled octopus and a slice of fig cheesecake";

export default function Hero() {
  const reduce = useReducedMotion();
  const fade = (delay) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          transition: { duration: 1.4, delay, ease: [0.16, 1, 0.3, 1] },
        };

  return (
    <section className="relative h-[100svh] min-h-[600px] w-full overflow-hidden">
      {/* ---------- mobile & tablet composition ---------- */}
      <div className="absolute inset-0 lg:hidden">
        <motion.div {...fade(0.1)} className="absolute inset-x-0 top-[10%] z-20">
          <Image
            src={WORDMARK}
            alt="Romy's"
            fittingType="fit"
            originWidth={2172}
            originHeight={724}
            className="mx-auto block w-[92%]"
          />
          <p className="mt-1 pr-[5%] text-right text-[8px] uppercase tracking-[0.52em] text-[#183B27]/80">
            Restro Bar
          </p>
        </motion.div>

        <motion.div {...fade(0.35)} className="absolute inset-x-0 top-[19%] z-10">
          <Image
            src={HERO_COLLAGE}
            alt={COLLAGE_ALT}
            fittingType="fit"
            originWidth={1199}
            originHeight={1312}
            className="mx-auto block w-full"
          />
        </motion.div>

        <motion.div {...fade(0.6)} className="absolute bottom-[5%] left-[6%] z-20">
          <p className="text-[9px] uppercase leading-[2] tracking-[0.4em] text-[#183B27]/85">
            Good food, good drinks, all day.
          </p>
          <span aria-hidden="true" className="mt-3 block h-px w-14 bg-[#183B27]/45" />
        </motion.div>
      </div>

      {/* ---------- desktop composition ---------- */}
      <div className="absolute inset-0 hidden lg:block">
        <motion.div {...fade(0.35)} className="absolute right-[4%] top-[7%] z-10 w-[40%]">
          <Image
            src={HERO_COLLAGE}
            alt={COLLAGE_ALT}
            fittingType="fit"
            originWidth={1199}
            originHeight={1312}
            className="block w-full"
          />
        </motion.div>

        <motion.div {...fade(0.1)} className="absolute left-[5%] top-[13%] z-20 w-[54%]">
          <Image
            src={WORDMARK}
            alt="Romy's"
            fittingType="fit"
            originWidth={2172}
            originHeight={724}
            className="block w-full"
          />
          <p className="mt-3 text-right text-[9px] uppercase tracking-[0.62em] text-[#183B27]/75">
            Restro Bar
          </p>
        </motion.div>

        <motion.div {...fade(0.6)} className="absolute bottom-[7%] left-[5%] z-20">
          <p className="text-[10px] uppercase leading-[2] tracking-[0.5em] text-[#183B27]/85">
            Good food, good drinks, all day.
          </p>
          <span aria-hidden="true" className="mt-4 block h-px w-24 bg-[#183B27]/45" />
        </motion.div>
      </div>
    </section>
  );
}