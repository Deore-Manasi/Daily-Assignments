import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { addme, subme } from "../slices/Demoslice";

export default function Navbar() {
  const value = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();
  return (
    <>
      <br></br>
      <button onClick={() => dispatch(subme())}>-</button>
      <div>
        <p>Hii this is your play {value}</p>
      </div>
      <button onClick={() => dispatch(addme())}>+</button>
      <br></br>
      <hr></hr>
    </>
  );
}
