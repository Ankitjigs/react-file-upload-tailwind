import { type ReactNode } from "react";
import { cn } from "../../libs/classNames";

interface TooltipProps {
  content: ReactNode;
  children: ReactNode;
  side?: "top" | "bottom" | "left" | "right";
  className?: string;
  wrapperClassName?: string;
}

export const Tooltip = ({
  content,
  children,
  side = "top",
  className,
  wrapperClassName = "",
}: TooltipProps) => {
  return (
    <div className={cn("group/tooltip relative inline-flex", wrapperClassName)}>
      {children}
      <div
        className={cn(
          "pointer-events-none absolute z-9999 flex items-center justify-center rounded-md bg-[#2c2c2c] px-2.5 py-1.5 text-xs font-medium text-slate-50 shadow-sm transition-opacity duration-200 whitespace-nowrap opacity-0 group-hover/tooltip:opacity-100! group-focus-within/tooltip:opacity-100!",
          side === "top" && "bottom-full mb-1.5 left-1/2 -translate-x-1/2",
          side === "bottom" && "top-full mt-1.5 left-1/2 -translate-x-1/2",
          side === "left" && "right-full mr-1.5 top-1/2 -translate-y-1/2",
          side === "right" && "left-full ml-1.5 top-1/2 -translate-y-1/2",
          className,
        )}
      >
        {content}
      </div>
    </div>
  );
};
