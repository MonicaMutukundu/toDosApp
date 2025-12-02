import redux from "redux";
import todoReducer from "./Reducer/TodoReducer";

export const store=redux.createStore(todoReducer);