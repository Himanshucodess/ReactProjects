import { useState } from 'react'

function App() {
  const [count, setCount] = useState("olive")

  return (
    <>

   <div className="w-full h-screen" style={{backgroundColor: count}}>
    <div className="fixed bottom-12 inset-x-0 flex flex-wrap justify-center gap-5 px-5 py-5 text-gray rounded-lg" >
<div className="flex flex-wrap justify-center gap-3 text-white bg-gray-100 px-5 py-5 rounded-lg" style={{backgroundColor : '#0992C2'}}>
<button className="bg-red px-3 py-1 rounded text-white" onClick={() => setCount("Red")}
  style={{backgroundColor:"red"}}>RED
</button>

<button className="bg-red px-3 py-1 rounded text-white" onClick={() => setCount("#FFD150")}
  style={{backgroundColor:"#FFD150"}}>yellow
</button>

<button className="bg-red px-3 py-1 rounded text-white" onClick={() => setCount("#FF9760")}
  style={{backgroundColor:"#FF9760"}}>orange
</button>

<button className="bg-red px-3 py-1 rounded text-white" onClick={() => setCount("blue")}
  style={{backgroundColor:"blue"}}>blue

</button>


</div>    
</div>
</div>
    
    </>
  )
}

export default App
