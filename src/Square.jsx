//方塊
export default function Square({value,onSquareClick}) {
 return (
     <>
       <button className="cell x" onClick={onSquareClick}>{value}</button>
     </>
 )
}