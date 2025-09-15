import type { UPegColor } from "@/shared/lib/types";
import PegStationCell from "./PegStationCell";
import { getCssColor } from "@/shared/lib/palette";
import { cn } from "@/lib/utils";

type Props = { color?: UPegColor };
function PegStation({ color }: Props) {
  const colorStyle = getCssColor(color);
  return (
    <div
      className={cn(
        "p-8 border-1 border-gray-800 w-[calc(32px*6)] h-[calc(32px*6)]",
        colorStyle
      )}
    >
      <div className="flex flex-wrap w-[128px] h-[128px]">
        {Array(4)
          .fill(null)
          .map((_, i) => (
            <PegStationCell key={i} />
          ))}
      </div>
    </div>
  );
}
export default PegStation;
