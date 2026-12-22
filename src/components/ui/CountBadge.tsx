import { useRef } from "react";
import { useBumpOnChange } from "@/animations/useBumpOnChange";

type CountBadgeProps = {
  count: number;
  className?: string;
};

export default function CountBadge({ count, className = "" }: CountBadgeProps) {
  const badgeRef = useRef<HTMLSpanElement>(null);
  useBumpOnChange(badgeRef, count);

  if (count === 0) return null;

  return (
    <span
      ref={badgeRef}
      className={`badge badge-primary badge-sm ${className}`}
    >
      {count}
    </span>
  );
}
