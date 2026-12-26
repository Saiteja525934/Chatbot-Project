import { useState } from 'react'
import { ChatInput } from './components/ChatInput';
import ChatMessages from './components/ChatMessages';
import './App.css'


function App(){
  const [chatMessages, setChatMessages] = useState([
      {
          id: 'id1',
          message: "Hi chatgpt",
          sender: "user"
      },
      {
          id: 'id2',
          message: "Hi saiteja! what's your new idea!", sender: "robot"
      }
  ]);

  return (
    <div className="app-conatiner">
        <ChatMessages
            chatMessages = {chatMessages}
        />
        <ChatInput
            chatMessages={chatMessages}
            setChatMessages={setChatMessages}
        />
    </div>
        );
}

export default App
