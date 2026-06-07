import { useState, useReducer } from "react";

export default function useRedu(){
    const [ count, setCount ]= useState(0);
    const [ count, dispatch ]= useReducer(countHandler, 0);
    
}