import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
 
  const [counter, SetCounter] = useState(0)

  const addValue =() => {
    console.log("clicked",counter);
    if(counter < 10) {
    SetCounter(counter + 1)
    }
  }


  const subvalue =()=>{

    console.log("clicked",counter);
    if(counter >0){
    SetCounter(counter-1)
    }
  }
  return (
    <>
     <h1 className="bg-green-500 text-white px-4 py-2 rounded-xl" >Click counter </h1>
     <button onClick={addValue} color='green'>ADD {counter}</button>
     <br />
     <button onClick={subvalue}>SUB{counter}</button>
     <p>{counter}</p>
     <p>{counter}</p>
     <p>{counter}</p>
     <p>{counter}</p>
    </>
  )
}

export default App
