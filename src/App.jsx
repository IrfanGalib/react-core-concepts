import "./counter";
import "./App.css";
import Users from "./Users";
import {Suspense} from 'react'

const fetchUsers = fetch("https://jsonplaceholder.typicode.com/posts#");
.then(res => res.json())


function App() {
  function handleClick() {
    alert("I am Clicked");
  }

  function handleClick3() {
    alert("Clicked hoy hoy");
  }

  const handleAdd5 = (num) => {
    const newNum = num + 5;
    alert(newNum);
  };

  return (
    <>
      <h3>Vite + React</h3>

  <Suspense fallback ={
    <h3>Loading...</h3>
  } >
    <Users fetchUsers = {fetchUsers}></Users>
  </Suspense>

      <Counter></Counter>

      {/* <button onClick="handleClick()">Click Me</button> */}
      <button onClick={handleClick}>Click Me</button>
      <button
        onClick={function handleClick2() {
          alert("Clicked Ula Ula");
        }}
      >
        Click Me 2
      </button>

      <button onClick={handleClick3}>Click Me 3</button>
      <button onClick={() => alert("Click Hookka Huya")}>Click Me 4</button>

      <button onClick={() => handleAdd5(10)}>Click Add 5</button>
    </>
  );
}

export default App;
