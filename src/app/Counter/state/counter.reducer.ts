import { createReducer, on } from "@ngrx/store";
import { InitialState } from "./counter.state";
import { customIncrement, decrement, increment, reset, toggleCustomInput } from "./counter.actions";

export const counterReducer = createReducer(
    InitialState,
    on(increment, (state) => {
        return {
            ...state,
            counter : state.counter + 1 
        }
    }),
    on(decrement, (state) => {
        return {
            ...state,
            counter : state.counter - 1 
        }
    }),
    on(reset, (state) => {
        return {
            ...state,
            counter : 0 
        }
    }),
    on(customIncrement, (state,action) => {
        console.log(action.value)
        return {
            ...state,
            counter : state.counter + action.value
        }
    }),
    on(toggleCustomInput, (state) => {
        return {
            ...state,
            toggle : !state.toggle
        }
    })
)