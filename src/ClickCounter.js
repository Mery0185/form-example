import { useRef } from "react";

export default function ClickCounter() {
  const countRef = useRef(0); //  начальноне значение

  function handleClick() {
    countRef.current += 1; //  измененное значение
    console.log("Кликнули", countRef.current);
  }

  return <button onClick={handleClick}>Кликни на меня</button>;
}
