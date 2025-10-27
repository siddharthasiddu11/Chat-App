
import { useEffect, useState } from 'react'
import './App.css'

function App() {
  
  const [messages, setMessages] = useState(["hello" , "namaste"])

  useEffect(() =>{
    const ws = new WebSocket("ws://localhost:8080");

    ws.onmessage = (event) => {
     setMessages(m => [...m, event.data]) 
   }

  })

  return (
    <>
      <div className='h-screen w-screen bg-black text-white'>
        <br/> <br/>
        <div className='h-[92vh] '>
         {messages.map(message=> <div className='m-8'>
           <span className='bg-white text-black rounded p-4 '>            
            {message} 
           </span>
        </div>)}
        </div>
        <div className='w-full text-white flex'>
          <input id='message' className="flex-1 text w-full p-4"  placeholder='message'/>
          <button onClick={() => {
            const message = document.getElementById("message")?.value
          }} className='bg-purple-600 text-white p-4'>Send Message</button>
        </div>
      </div>
    </>
  )
}

export default App
