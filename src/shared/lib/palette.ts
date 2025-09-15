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
    case "orange":
    case "green":
    case "yellow":
      return `bg-${color}-500`;
    default:
      return null;
  }
};

export default palette;
