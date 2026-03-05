//方塊
export default function Square({value,onSquareClick}) {

 return (
     <>
       <button className={`cell ${value ? value.toLowerCase():""}` } onClick={onSquareClick}>{value}</button>
     </>
 )
}