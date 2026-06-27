import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const AIChat: React.FC = () => {
  const { messages, sendChatMessage } = useApp();
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const prompts = [
    'Symptom checker: Headache 🤕',
    'Explain BP 120/80 vitals 💓',
    'How do I upload prescription? 📄',
    'Advice for high fever 🌡️'
  ];

  // Auto scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    
    // Manage simulated typing state when user sends a message
    if (messages.length > 0 && messages[messages.length - 1].sender === 'user') {
      setIsTyping(true);
    } else {
      setIsTyping(false);
    }
  }, [messages]);

  const handleSend = (textToSend: string) => {
    if (!textToSend.trim()) return;
    sendChatMessage(textToSend);
    setInputText('');
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSend(inputText);
  };

  return (
    <div className="chat-container">
      {/* Header */}
      <div className="app-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              backgroundColor: 'rgba(147, 51, 234, 0.1)',
              color: '#9333ea',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <Bot size={20} />
          </div>
          <div style={{ textAlign: 'left' }}>
            <h2 className="header-title" style={{ fontSize: '15px' }}>AI Health Assistant</h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '10px', color: 'var(--success-text)' }}>
              <span style={{ width: '6px', height: '6px', backgroundColor: 'var(--success)', borderRadius: '50%' }} />
              <span>Diagnostic Companion • Online</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main chat viewport */}
      <div className="app-content" style={{ display: 'flex', flexDirection: 'column', paddingBottom: '10px' }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <div className="chat-messages">
            {messages.map(msg => (
              <div key={msg.id} className={`message-bubble ${msg.sender}`}>
                {msg.text}
                <span className="message-meta">{msg.timestamp}</span>
              </div>
            ))}
            
            {isTyping && (
              <div className="message-bubble ai typing-indicator">
                <div className="typing-dot" />
                <div className="typing-dot" />
                <div className="typing-dot" />
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Disclaimer warning */}
        <div
          style={{
            padding: '8px 12px',
            backgroundColor: '#fffbeb',
            border: '1px solid rgba(245, 158, 11, 0.15)',
            borderRadius: '10px',
            fontSize: '10.5px',
            color: 'var(--text-secondary)',
            textAlign: 'left',
            display: 'flex',
            gap: '6px',
            alignItems: 'center',
            marginBottom: '10px'
          }}
        >
          <ShieldCheck size={14} className="color-primary" style={{ flexShrink: 0 }} />
          <span>This AI assistant provides information, not formal diagnoses. If in doubt, book a Doctor consultation.</span>
        </div>

        {/* Categories / Predefined Prompts */}
        <div className="chat-prompts-container">
          {prompts.map(p => (
            <button
              key={p}
              className="chat-prompt-pill"
              onClick={() => handleSend(p.replace(/🤕|💓|📄|🌡️/g, '').trim())}
            >
              {p}
            </button>
          ))}
        </div>

        {/* Chat input form */}
        <form onSubmit={handleFormSubmit} className="chat-input-row">
          <input
            type="text"
            className="form-input"
            style={{ borderRadius: '14px', flex: 1 }}
            placeholder="Type health question..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            disabled={isTyping}
          />
          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '45px', height: '45px', borderRadius: '14px', padding: 0 }}
            disabled={isTyping}
          >
            <Send size={18} />
          </button>
        </form>
      </div>
    </div>
  );
};
export default AIChat;
