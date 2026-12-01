import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";

function App() {
  const [data, setData] = useState({ login: "", psw: "" });

  const handleChange = (e) => {
    console.log(e.target.name);
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Data ready to save");
  };

  console.log(data);

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <input
          type="text"
          value={data.login}
          name="login"
          onChange={handleChange}
        ></input>
      </div>
      <div>
        <input
          type="text"
          value={data.psw}
          name="psw"
          onChange={handleChange}
        ></input>
      </div>
      <button>Add smth to database</button>
    </form>
  );
}

// useRef experiement

function RefTest() {
  const [text, setText] = useState("");
  const counter = useRef(0);
  const inputElement = useRef();

  const send = () => {
    counter.current += 1;
    // inputElement.current.focus();
    console.log(inputElement.current.value);
    // console.log({ name: inputElement.current.value });
  };

  console.log(text, counter.current);
  return (
    <div>
      <input type="text" ref={inputElement}></input>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
      ></input>
      <button onClick={send}>Send</button>
    </div>
  );
}

const root = createRoot(document.getElementById("root"));
root.render(<RefTest />);
