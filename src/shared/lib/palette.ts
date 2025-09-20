import type { UPegColor } from "./types";

const palette = {
  blue: "#0000FF",
  orange: "#FFBB00",
  green: "#00FF00",
  yellow: "#FFFF00",
};

export const getCssColor = (color?: UPegColor) => {
  switch (color) {
    case "blue":
      return "bg-blue-500";
    case "orange":
      return "bg-orange-500";
    case "green":
      return "bg-green-500";
    case "yellow":
      return "bg-yellow-500";
    default:
      return null;
  }
};

export default palette;
