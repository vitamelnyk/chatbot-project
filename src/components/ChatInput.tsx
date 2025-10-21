import { useState, type ReactNode } from 'react'
import { Chatbot } from 'supersimpledev';
import dayjs from 'dayjs';
import LoadingPrifileImage from '../assets/loading-spinner.gif'
import './ChatInput.css';

type ChatInputProps = {
  chatMessages: {
    id: string;
    message: string | ReactNode;
    sender: string;
    time?: string;
  }[],
  setChatMessages: (chatMessages: {
    id: string;
    message: string | ReactNode;
    sender: string;
    time?: string;
  }[]) => void;
}

export function ChatInput({ chatMessages, setChatMessages }: ChatInputProps) {
  const [inputText, setInputText] = useState('');

  function saveInputText(event: { target: { value: string } }) {
    setInputText(event.target.value);
  }

  async function sendMessage() {
    setInputText('')
    const newChatMessages = [
      ...chatMessages, {
        message: inputText,
        sender: 'user',
        time: dayjs(dayjs().valueOf()).format('h:mma'),
        id: crypto.randomUUID()
      }
    ]
    setChatMessages(newChatMessages);
    setChatMessages([
      ...newChatMessages, {
        message: <img className="loading-spinner-img" src={LoadingPrifileImage} />,
        sender: 'robot',
        id: crypto.randomUUID(),
      }
    ]);

    const response = await Chatbot.getResponseAsync(inputText);
    setChatMessages([
      ...newChatMessages, {
        message: response,
        sender: 'robot',
        time: dayjs(dayjs().valueOf()).format('h:mma'),
        id: crypto.randomUUID()
      }
    ]);
  }

  function saveInputKey(event: { key: string }) {
    if (event.key === 'Escape') {
      setInputText('');
    }
    if (event.key === 'Enter') {
      sendMessage();
    }
  }

  function clearMessage() {
    setChatMessages([])
  }

  return (
    <div className="chat-input-container">
      <input
        placeholder="Send a massage to Chatbot"
        size={30}
        onChange={saveInputText}
        value={inputText}
        onKeyDown={saveInputKey}
        className="chat-input"
      />
      <button
        onClick={sendMessage}
        className="send-button"
      >Send</button>
      <button 
        onClick={clearMessage} 
        className="clear-button">
        Clear
      </button>
    </div>
  );
}