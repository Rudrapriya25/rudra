import react from "react";
import { useDispatch, useSelector } from "react-redux";
export const ChildrenForRedux=()=>{
  const products=[
    { id: 1, name: "HP", price: 10 },
    { id: 2, name: "DELL", price: 240 },
    { id: 3, name: "ASUS", price: 35 },
  ]
  const count =useSelector((state)=>state.count)
  const dispatch =useDispatch();
  
  return(
    <>
      <h1>CHILDREN FOR REDUX</h1>
      {products.map((item) => (
        <div key={item.id}>
          <h1>{item.name}</h1>
          <button onClick={() => dispatch({ type: "INCRE", product: item })}>INCREMENT</button>
        </div>
      ))}
      {products.map((item) => (
        <div key={item.id}>
          <h1>{item.name}</h1>
          <button onClick={() => dispatch({ type: "DECRE", product: item })}>DECREMENT</button>
        </div>
      ))}
      {count.map((i) => { return <div key={i.id}><h1>{i.name}</h1></div> })}
    </>
  )
}