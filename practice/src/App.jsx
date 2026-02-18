import { useState } from 'react'
import Buttons from './components/Buttons'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>

      <div className="bg-black min-h-screen w-full flex flex-col">  



<Buttons/>
</div>
    </>
  )
}

export default App
