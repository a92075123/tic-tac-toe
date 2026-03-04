import Square from "./Square.jsx";
import {useState} from "react";

export default function Board() {

  const [xIsNext,setXIsNext] = useState(true);
  const [squares, setSquares] = useState(Array(9).fill(null));

  return(
      <>
        <div className="board">
          {Array.from({length: 9},( _ , i)=>(
            <Square key={i} value={squares[i]} onSquareClick={() => handleClick(i)}/>
          ))}
        </div>
      </>
  )

  function handleClick(i) {
    //複製陣列
    const nextSquares = squares.slice();
    //陣列目標元素不為null時 return
    if(nextSquares[i]) return;
    xIsNext == true ? nextSquares[i] = 'X' : nextSquares[i] = "O";
    setSquares(nextSquares);
    setXIsNext(!xIsNext)
  }
}