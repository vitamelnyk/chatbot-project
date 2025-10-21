import { useState, useEffect } from 'react'
import { ChatInput } from './components/ChatInput'
import ChatMessages from './components/ChatMessages';

import './App.css'

function App() {
  type ChatMessage = {
    id: string;
    sender: string;
    message: string | React.ReactNode;
    time?: string;
  }

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(() => {
    try {
      const raw = localStorage.getItem('messages')
      if (!raw) return []
      return JSON.parse(raw) as ChatMessage[]
    } catch {
      return []
    }
  })
  //const [chatMessages, setChatMessages] = useState(JSON.parse(localStorage.getItem('messages')) || [])
  /*{
    message: 'hello chatbot',
    sender: 'user',
    id: 'id1'
  }, {
    message: 'Hello! How can I help you?',
    sender: 'robot',
    id: 'id2'
  }, {
    message: 'can you get me todays date?',
    sender: 'user',
    id: 'id3'
  }, {
    message: 'Today is October 10',
    sender: 'robot',
    id: 'id4'
  }*/

  //const [chatMessages, setChatMessages] = array;
  //const chatMessages = array[0];
  //const setChatMessages = array[1];
  // useEffect(() => {
  //   Chatbot.addResponses({
  //     hay: 'Hello user',
  //     doc: 'You login account'
  //   })
  // }, [])
  useEffect(() => {
    localStorage.setItem('messages', JSON.stringify(chatMessages))
  }, [chatMessages])


  let title;
  if (chatMessages.length === 0) {
    title = 'Chatbot Project';
  } else {
    title = `${chatMessages.length} Messages`;
  }

  return (
    <>
      <link rel="icon" type="image/svg+xml" href="src/assets/robot.png" />
      <title>{title}</title>
      <div className="app-container">
        <ChatMessages
          chatMessages={chatMessages}
        />
        <ChatInput
          chatMessages={chatMessages}
          setChatMessages={setChatMessages}
        />
      </div>
    </>
  );
}

export default App
