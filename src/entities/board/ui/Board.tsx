import { Peg } from "@/entities/peg/@x/board";
import Cell from "./Cell";
import PegStation from "./PegStation";

type Props = {};

function Board({}: Props) {
  return (
    <div className="flex flex-col relative">
      <div className="flex flex-row">
        <PegStation color="blue" />
        <div className="flex flex-col">
          {Array(6)
            .fill(0)
            .map((_, i) => (
              <Cell key={i} />
            ))}
        </div>
        <div className="flex flex-col">
          {Array(6)
            .fill(0)
            .map((_, i) => (
              <Cell key={i} color={i > 0 ? "orange" : undefined} />
            ))}
        </div>
        <div className="flex flex-col">
          {Array(6)
            .fill(0)
            .map((_, i) => (
              <Cell key={i} color={i == 1 ? "orange" : undefined} />
            ))}
        </div>
        <PegStation color="orange" />
      </div>
      <div className="flex flex-row">
        <div>
          <div className="flex flex-row">
            {Array(6)
              .fill(0)
              .map((_, i) => (
                <Cell key={i} color={i == 1 ? "blue" : undefined} />
              ))}
          </div>
          <div className="flex flex-row">
            {Array(6)
              .fill(0)
              .map((_, i) => (
                <Cell key={i} color={i > 0 ? "blue" : undefined} />
              ))}
          </div>
          <div className="flex flex-row">
            {Array(6)
              .fill(0)
              .map((_, i) => (
                <Cell key={i} />
              ))}
          </div>
        </div>
        <div className="w-[calc(32px*3)] relative">
          <div className="absolute top-0 left-0 w-0 h-0 border-t-[48px] border-r-[48px] border-l-[48px] border-l-transparent border-r-transparent border-t-orange-500" />
          <div className="absolute top-0 left-0 w-0 h-0 border-t-[48px] border-b-[48px] border-l-[48px] border-l-blue-500 border-b-transparent border-t-transparent" />
          <div className="absolute top-0 right-0 w-0 h-0 border-t-[48px] border-b-[48px] border-r-[48px] border-r-green-500 border-b-transparent border-t-transparent" />
          <div className="absolute bottom-0 left-0 w-0 h-0 border-b-[48px] border-r-[48px] border-l-[48px] border-l-transparent border-r-transparent border-b-yellow-500" />
        </div>
        <div>
          <div className="flex flex-row">
            {Array(6)
              .fill(0)
              .map((_, i) => (
                <Cell key={i} />
              ))}
          </div>
          <div className="flex flex-row">
            {Array(6)
              .fill(0)
              .map((_, i) => (
                <Cell key={i} color={i < 5 ? "green" : undefined} />
              ))}
          </div>
          <div className="flex flex-row">
            {Array(6)
              .fill(0)
              .map((_, i) => (
                <Cell key={i} color={i == 4 ? "green" : undefined} />
              ))}
          </div>
        </div>
      </div>
      <div className="flex flex-row">
        <PegStation color="yellow" />
        <div className="flex flex-col">
          {Array(6)
            .fill(0)
            .map((_, i) => (
              <Cell key={i} color={i == 4 ? "yellow" : undefined} />
            ))}
        </div>
        <div className="flex flex-col">
          {Array(6)
            .fill(0)
            .map((_, i) => (
              <Cell key={i} color={i < 5 ? "yellow" : undefined} />
            ))}
        </div>
        <div className="flex flex-col">
          {Array(6)
            .fill(0)
            .map((_, i) => (
              <Cell key={i} />
            ))}
        </div>
        <PegStation color="green" />
      </div>
      <Peg color="blue" x={32*2} y={32 * 6} />
    </div>
  );
}
export default Board;
