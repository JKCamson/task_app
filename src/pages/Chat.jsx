import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot } from 'lucide-react';
import '../styles/Chat.css';

const MOCK_RESPONSES = [
  "That sounds like a solid plan. I can help you break it down into smaller tasks if you'd like.",
  "Here's a tip: try the Pomodoro technique to stay focused on that.",
  "I've noted that down for you. Is there anything else you'd like to discuss?",
  "Remember to take breaks! Screen time can be exhausting.",
  "That's a great goal for today. You've got this!"
];

const Chat = () => {
  const [messages, setMessages] = useState([
    { id: 1, text: "Hello! I'm your AI productivity assistant. How can I help you plan your day?", sender: 'ai' }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = { id: Date.now(), text: input, sender: 'user' };
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    // Mock AI response
    setTimeout(() => {
      const aiResponse = MOCK_RESPONSES[Math.floor(Math.random() * MOCK_RESPONSES.length)];
      setMessages(prev => [...prev, { id: Date.now() + 1, text: aiResponse, sender: 'ai' }]);
    }, 1000);
  };

  return (
    <div className="page-container chat-page">
      <header className="page-header" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <Bot size={28} color="var(--primary)" />
        <h1 className="text-gradient">AI Assistant</h1>
      </header>

      <div className="chat-messages">
        {messages.map(msg => (
          <div key={msg.id} className={`message ${msg.sender}`}>
            {msg.text}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSend} className="chat-input-container">
        <input 
          type="text" 
          placeholder="Ask me anything..." 
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit" className="chat-send-btn">
          <Send size={20} style={{ marginLeft: '-2px' }} />
        </button>
      </form>
    </div>
  );
};

export default Chat;
