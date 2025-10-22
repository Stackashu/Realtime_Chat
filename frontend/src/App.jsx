import React, { useState } from 'react'
import './App.css'
import {useSocket} from './SocketProvider.jsx'
const App = () => {

  const {sendMessage,messages} = useSocket()
  const [sendmessage,setSendMessage] = useState('')
  
  const handleKeyPress = (e) => {
    if(e.key === 'Enter') {
      if(sendmessage.trim()) {
        sendMessage(sendmessage);
        setSendMessage('');
      }
    }
  }
  return (
    <div>
      <h1>Chat section</h1>
      <div className='chat-Section'>
        <div className='messageBox-outside'>
          <div className='messages'>
            {messages.map((m,idx)=>{
              return <h1 key={idx}>{m} </h1>
            })}
          </div>
        </div> 

        <div className='lower-field'>
          <input value={sendmessage} onChange={(e)=>setSendMessage(e.target.value)} onKeyPress={handleKeyPress} className='input' type='text' placeholder='Enter your message here...' />
          <button onClick={() => {
            if(sendmessage.trim()) {
              sendMessage(sendmessage);
              setSendMessage('');
            }
          }}>send message</button>
        </div>
      </div>
    </div>
  )
}

export default App
