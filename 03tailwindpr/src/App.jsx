import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'


function App() {
  const [count, setCount] = useState(0)

  function changered(){
    console.log("clicked")
    bgcolor: 'red'
  }

  return (
    <>
<h1 className="text-3xl font-bold underline"> hellloooo</h1>
<button onClick={changered} className=' colour green '>hello </button>
    </>
  )
}

export default App
