import React,{useContext} from "react";
import {CounterContext} from './CounterProvider';
import "./style.css";

export default function App() {
  const {count,increment,decrement,reset}=useContext(CounterContext);
  return (
    <div>
     <h2>Count: {count}</h2>
     <button onClick={increment}>increment</button>
     <button onClick={decrement}>decrement</button>
     <button onClick={reset}>reset</button>
    </div>
  );
}
