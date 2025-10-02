import { useReducer } from 'react';

// Reducer function (you'll complete the logic here)
function counterReducer(state, action) {
   switch (action.type) {
      case 'increase':
         // return new state
         return {
            ...state,
            count: state.count + 1,
            history: [...state.history, state.count + 1],
         };
      case 'decrease':
         // return new state
         return {
            ...state,
            count: state.count - 1,
            history: [...state.history, state.count - 1],
         };
      case 'reset':
         // return new state
         return {
            ...state,
            count: 0,
            history: [],
         };
      case 'delete':
         return {
            ...state,
            history: state.history.filter((_, i) => i !== action.index),
         };
      default:
         return state;
   }
}

export function Counter() {
   const initialState = {
      count: 0,
      history: [],
   };

   const [state, dispatch] = useReducer(counterReducer, initialState);

   function handleDelete(index) {
      return dispatch({ type: 'delete', index });
   }

   return (
      <div>
         <h1>Count: {state.count}</h1>
         <button onClick={() => dispatch({ type: 'increase' })}>
            Increment +
         </button>
         <button onClick={() => dispatch({ type: 'decrease' })}>
            Decrement -
         </button>
         <button onClick={() => dispatch({ type: 'reset' })}>Reset</button>

         <h2>History:</h2>
         <ul>
            {state.history.map((value, index) => (
               <li key={index}>
                  {value}
                  <button onClick={() => handleDelete(index)}>Delete</button>
               </li>
            ))}
         </ul>
      </div>
   );
}
