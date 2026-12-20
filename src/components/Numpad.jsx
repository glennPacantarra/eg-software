import { useState, useEffect } from "react";

function Numpad({ onButtonPress }) {
  const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];

  const handleButtonPress = (number) => {
    onButtonPress(number);
  };

  return <div className="grid grid-cols-3 gap-2"></div>;
}
