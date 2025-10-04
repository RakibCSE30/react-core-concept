import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Counter from './Counter';
import User from './User';
import Friends from './Friends';

function App() {
   function handelClick(){
    alert("Button is clicked");
   }
   const handelClick2 = () =>{
    alert("Button 2 is clicked");
   }
   const five5 = (num) =>{
    alert(num+3);

   }

   
  return (
    <>
     
      <h1>Vite + React</h1>
      <Friends></Friends>
      <User></User>
      <Counter></Counter>
      <button onClick={handelClick}>Click me</button>
      <button onClick={handelClick2}>Click me 2</button>
      <button onClick={() =>  alert("third clicked")}>Click me 3</button>
      <button onClick={() => five5(5)}>click me 4</button>
       
       
    </>
  )
}

export default App
