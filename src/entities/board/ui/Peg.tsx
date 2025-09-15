type Props = {}
function Peg({}: Props) {
  return (
    <div draggable className="flex flex-col items-center absolute w-8 h-8">
      <div className="w-4 h-4 rounded-[50%] bg-green-500"></div>
      <div className="w-6 h-4 rounded-t-[50%] bg-green-500"></div>
    </div>
  )
}
export default Peg