import { cn } from "@/lib/utils";

export default function Annotation({ children, className }) {
  return <p className={cn("text-annotation text-[#183B27]/45", className)}>{children}</p>;
}