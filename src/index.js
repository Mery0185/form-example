import { useState } from "react";
import { createRoot } from "react-dom/client";

function App() {
  const [data, setData] = useState({ name: "", code: "" });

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
          value={data.name}
          name="name"
          onChange={handleChange}
        ></input>
      </div>
      <div>
        <input
          type="text"
          value={data.code}
          name="code"
          onChange={handleChange}
        ></input>
      </div>
      <button>Add smth to database</button>
    </form>
  );
}

const root = createRoot(document.getElementById("root"));
root.render(<App />);
