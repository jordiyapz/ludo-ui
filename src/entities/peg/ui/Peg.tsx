import { cn } from "@/lib/utils";
import { getCssColor } from "@/shared/lib/palette";
import type { UPegColor } from "@/shared/lib/types";

type Props = { color?: UPegColor; x?: number; y?: number };
function Peg({ color, x = 0, y = 0 }: Props) {
  const colorStyle = getCssColor(color);
  return (
    <div
      draggable
      className="flex flex-col items-center absolute w-8 h-8"
      style={{ top: y, left: x }}
    >
      <div className={cn("w-4 h-4 rounded-[50%] border-1 border-gray-800", colorStyle)}></div>
      <div className={cn("w-6 h-4 rounded-t-[50%] border-1 border-gray-800", colorStyle)}></div>
    </div>
  );
}
export default Peg;
