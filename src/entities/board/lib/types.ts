export interface BoardDTO {
  id: string;
  numOfPlayers: number;
  state: "idle" | "move" | "roll";
  turn: number;
  lastDieValue: number;
  createdAt: string;
}
