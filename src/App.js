import logo from "./logo.svg";
import "./App.css";
import Profile from "./components/profile";
import ShoppingList from "./components/shoppinglist";
import { useState, useEffect } from "react";
import Pokemon from "./components/pokemon";

function MyButton(props) {
  return (
    <>
      {" "}
      <button onClick={props.onClick} className={props.className}>
        {props.name} is clicked {props.count} times
      </button>
    </>
  );
}

function welcomealert() {
  alert("Welcome to my uday website!");
}

function App() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);
  // useEffect(() => {
  //   alert("Welcome to my website!");
  // }, [count]);

  function onhandleclick() {
    setCount(count + 1);
  }

  function onhandleclickminus() {
    setCount(count - 1);
  }

  return (
    <>
      <MyButton
        className="avatar"
        name="uday"
        count={count}
        onClick={onhandleclick}
      ></MyButton>
      <MyButton
        name="Geeth"
        count={count}
        onClick={onhandleclickminus}
      ></MyButton>
      <Profile></Profile>

      <ShoppingList></ShoppingList>
    </>
  );

  // return <Pokemon></Pokemon>
}

export default App;
