/** 
import "./index.css";
import { useState } from "react";


export  function App() {

async function main() {

}

let [number, setNumber] = useState('')

let [answer, setAnswer] = useState('')

const handleChange = (event) => {  // handle input's text
  setAnswer(event.target.value);
};

function Click() {

  let ok = Math.floor(Math.random() * 2)

  let ht = ""

  if (ok = 0) {
    ht = "tails"
  } else {
    ht = "heads"
  }

  if (answer == ht) {
    setNumber("gud")
  } else {
    setNumber("bad")
  }

}


  return (
    <>
      <h1>{number}</h1>
      <input placeholder="heads or tails" onChange={handleChange} />
      <button onClick={() => Click}> CLICK </button>
    </>
  );
}



export default App;
 */
