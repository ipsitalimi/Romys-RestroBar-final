import { cn } from "@/lib/utils";

export default function Kicker({ children, className }) {
  return (
    <p className={cn("text-[8.5px] uppercase tracking-[0.4em] text-[#183B27]/45", className)}>
      {children}
    </p>
  );
}