import react from "react";

export const initialstate = { count: [] }
function ReduceRedux(State, action) {
  switch (action.type) {
    case "INCRE":
      return { count:[...State.count,action.product ]}
    case "DECRE":
          let index = State.count.findIndex(item=> item.id === action.id);
            const updatecount =[...State.count]
            updatecount.splice(index,1);
            return {count: updatecount};

    case "RESET":
      return { count: 0 }
      default:
        return State

  }
}
export default ReduceRedux;