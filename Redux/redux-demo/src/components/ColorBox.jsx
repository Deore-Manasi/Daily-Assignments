import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { changeColor } from "../slices/ColourSlice";
export default function ColorBox() {
  const color = useSelector((state) => state.colour.color);
  const dispatch = useDispatch();
  return (
    <div>
      <div
        style={{
          width: "300px",
          height: "200px",
          backgroundColor: color,
          border: "2px solid black",
          textAlign: "center",
        }}
      >
        Current Color: {color}
      </div>
      <br></br>
      <div style={{ display: "flex", gap: "40px" }}>
        <button onClick={() => dispatch(changeColor("rgb(255,0,0)"))}>
          Red
        </button>

        <button onClick={() => dispatch(changeColor("rgb(0,255,0)"))}>
          Green
        </button>

        <button onClick={() => dispatch(changeColor("rgb(0,0,255)"))}>
          Blue
        </button>

        <button onClick={() => dispatch(changeColor("rgb(137, 9, 236)"))}>
          Purple
        </button>
      </div>
    </div>
  );
}
