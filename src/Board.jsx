import Square from "./Square.jsx";

export default function Board({squares,handleClick}) {

  return(
      <>
        <div className="board">
          {Array.from({length: 9},( _ , i)=>(
            <Square key={i}  value={squares[i]} onSquareClick={() => handleClick(i)}/>
          ))}
        </div>
        <br/>
      </>
  )


}