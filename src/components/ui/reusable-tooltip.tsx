import { type ReactElement } from "react";
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider,
} from "./tooltip";

type TooltipSide = "top" | "right" | "bottom" | "left";

interface ReusableTooltipProps {
  children: ReactElement;
  msg: string;
  side?: TooltipSide;
  align?: "start" | "center" | "end";
}

const ReusableTooltip = ({
  children,
  msg,
  side = "top",
  align = "center",
}: ReusableTooltipProps) => {
  return (
    <TooltipProvider delayDuration={100}>
      <Tooltip>
        <TooltipTrigger asChild>{children}</TooltipTrigger>

        <TooltipContent side={side} align={align}>
          {msg}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

export default ReusableTooltip;
