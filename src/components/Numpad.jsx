import { useState, useEffect } from "react";
import { MoveLeft } from "lucide-react";
function Numpad({ onButtonPress }) {
  const numbersBtns = [
    "0",
    "00",
    ".",
    "3",
    "2",
    "1",
    "6",
    "5",
    "4",
    "9",
    "8",
    "7",
  ];

  const handleButtonPress = (key) => {
    console.log(key);
  };

  return (
    <div className="grid grid-cols-3 p-2 bg-blue-200 overflow-auto h-100">
      <div className="grid p-6 grid-cols-3 col-span-2 ">
        {numbersBtns.toReversed().map((number) => (
          <button
            key={number}
            className="bg-blue-950 shadow-[-5px_-5px_10px_rgb(0_0_0/0.15)]  h-18 w-30   hover:bg-blue-900 text-amber-50 font-extralight py-2 px-4 rounded"
            onClick={() => handleButtonPress(number)}
          >
            {number}
          </button>
        ))}
      </div>
      <div className="grid p-6 grid-cols-1 ">
        <button
          key={"fn_backspace"}
          className="bg-red-900 pl-15  inset-shadow-red-800 inset-shadow-2xs shadow-2xs shadow-red-950  h-18 w-38
             hover:bg-red-600 text-amber-50"
          onClick={() => handleButtonPress("fn_backspace")}
        >
          <MoveLeft />
        </button>
        <button
          key={"fn_cancel"}
          className="bg-yellow-500  inset-shadow-yellow-800 inset-shadow-2xs shadow-2xs shadow-yellow-950  h-18 w-38
             hover:bg-yellow-600 text-amber-50"
          onClick={() => handleButtonPress("fn_cancel")}
        >
          <span>Cancel</span>
        </button>
        <button
          key={"fn_enter"}
          className="bg-green-800  inset-shadow-green-800 inset-shadow-2xs shadow-2xs shadow-green-950  h-18 w-38
             hover:bg-green-600 text-amber-50"
          onClick={() => handleButtonPress("fn_enter")}
        >
          <span>Enter</span>
        </button>
      </div>
    </div>
  );
}
export default Numpad;
