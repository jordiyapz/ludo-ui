import { Board, getBoard } from "@/entities/board";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/boards/$boardId")({
  component: RouteComponent,
  loader: ({ params }) => getBoard(params.boardId),
});

function RouteComponent() {
  const boardData = Route.useLoaderData();

  return (
    <section className="mx-auto w-[100%] flex">
      <Board />
      {boardData && (
        <div className="bg-amber-100 px-4 py-3 min-w-[20%]">
          <div className="border-2 w-10 h-10 flex items-center justify-center">
            {boardData?.lastDieValue}
          </div>
          <p>Turn: {boardData.turn}</p>
          <p>State: {boardData.state}</p>
        </div>
      )}
    </section>
  );
}
