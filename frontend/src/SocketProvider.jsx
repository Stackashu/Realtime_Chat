import React, { createContext, useCallback, useEffect, useState, useContext } from 'react';
import {io} from 'socket.io-client'

const SocketContext = createContext(null);

export const useSocket = ()=>{
    const context = useContext(SocketContext);
    if(!context) throw new Error('useSocket must be used within SocketProvider')
    return context;
}
const SocketProvider = ({children}) => {
    const [socket, setSocket] = useState(null);
    const [messages,setMessages] = useState([])
    
    const sendMessage = useCallback((msg)=>{
        if(socket) {
            console.log("sending message", msg);
            socket.emit('event:message', {message: msg});
        }
    },[socket])

    const onMessaageRecieved = useCallback( async(msg)=>{
      console.log('From server msg recv : ',msg)
      const {message} = await JSON.parse(msg)
      console.log(message,'incoming message')
      await setMessages(prev => [...prev,message])
    },[])
    
    useEffect(()=>{
        const _socket = io('http://localhost:5000')
        _socket.on('message',onMessaageRecieved)
        setSocket(_socket);
        
        _socket.on('connect', () => {
            console.log('Connected to server');
        });
        
        return ()=>{
            _socket.disconnect()
            setSocket(undefined)
            _socket.off('message',onMessaageRecieved)
        }
    },[])

    const values = {
     sendMessage,
     messages
    }
  return (
    <SocketContext.Provider value={values}>
        {children}
    </SocketContext.Provider>
  )
}

export default SocketProvider
