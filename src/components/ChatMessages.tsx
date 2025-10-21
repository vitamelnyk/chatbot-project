import { useRef, useEffect } from 'react'
import { ChatMessage } from './ChatMessage'
import './ChatMessages.css';

type ChatMessagesProps = {
  chatMessages: {
    id: string;
    message: string | React.ReactNode;
    sender: string;
    time?: string;
  }[]
}

function useAutoScroll(dependencies: React.DependencyList) {
  const chatMessagesRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const containerElem = chatMessagesRef.current
    if (containerElem) {
      containerElem.scrollTop = containerElem.scrollHeight
    }
  }, [dependencies]);
  return (
    chatMessagesRef
  )
}

function ChatMessages({ chatMessages }: ChatMessagesProps) {
  const chatMessagesRef = useAutoScroll(chatMessages);

  return (
    <div
      className="chat-messages-container"
      ref={chatMessagesRef}
    >
      <div className="welcome-text">
        {chatMessages.length === 0 && 'Welcome to the chatbot project! Send a message using the textbox below.'}
      </div>
      {chatMessages.map((chatMessage) => {
        return (
          <ChatMessage
            message={chatMessage.message}
            sender={chatMessage.sender}
            key={chatMessage.id}
            time={chatMessage.time}
          />
        )
      })}
    </div>
  )
}
export default ChatMessages;