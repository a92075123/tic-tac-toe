import Board from "./Board.jsx";
import {useState} from "react";

export default function Game() {

  const [xIsNext, setXIsNext] = useState(true);
  //9宮格狀態
  const [squares, setSquares] = useState(Array(9).fill(null));
  //是否結束
  const winner = calculateWinner(squares);

  return (
      <>
        <div className="game">
          {winner ?
              <div className='game-status winner'>勝利者: {winner}</div> :
              <div className='game-status'>輪到 {xIsNext ? 'X':'O'}</div>
          }
          <Board squares={squares} handleClick={handleClick}/>
          <button className="btn-restart" onClick={resetStartClick}>重新開始
          </button>
        </div>
      </>
  )

  //重新開始遊戲
  function resetStartClick() {
    const nextSquares = squares.slice().fill(null);
    setSquares(nextSquares);
    setXIsNext(true)
  }

  //每個方塊的點擊事件
  function handleClick(i) {
    //陣列目標元素不為null時 return
    if (squares[i] || calculateWinner(squares)) return;
    //複製陣列
    const nextSquares = squares.slice();
    nextSquares[i] = xIsNext ? 'X' : 'O';
    setSquares(nextSquares);
    setXIsNext(!xIsNext);
  }
}

//檢查是否勝利
function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a]
        === squares[c]) {
      return squares[a];
    }
  }
  return null;
}