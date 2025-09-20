import type { BoardDTO } from "./lib/types";

const baseUrl = "http://localhost:5298";

export function listBoard() {
  return new Promise((resolve) => {
    fetch(`${baseUrl}/boards`)
      .then((res) => res.json())
      .then(resolve);
  });
}

export function getBoard(id: string) {
  return new Promise<BoardDTO>((resolve) => {
    fetch(`${baseUrl}/boards/${id}`)
      .then((res) => res.json())
      .then(value => {
        resolve(value as BoardDTO);
      });
  });
}
