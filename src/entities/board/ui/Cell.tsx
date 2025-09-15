import { cn } from "@/lib/utils";
import { getCssColor } from "@/shared/lib/palette";
import type { UPegColor } from "@/shared/lib/types";

type Props = { color?: UPegColor };

export default function Cell({ color }: Props) {
  const colorStyle = getCssColor(color);
  return <div className={cn("border-1 border-gray-800 w-8 h-8", colorStyle)} />;
}
