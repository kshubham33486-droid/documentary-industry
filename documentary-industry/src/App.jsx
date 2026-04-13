import React, { useState, useRef, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  MessageSquare, 
  Image as ImageIcon, 
  Mic, 
  Send, 
  History, 
  User, 
  CreditCard, 
  Menu, 
  X,
  StopCircle,
  Upload,
  Sparkles,
  BookOpen,
  Brain,
  Target
} from 'lucide-react';
import './App.css';

// Pricing Component
const Pricing = () => {
  return (
    <div className="pricing-container">
      <h1 className="pricing-title">Choose Your Plan</h1>
      <p className="pricing-subtitle">Get started with Documentary Industry AI Assistant</p>
      
      <div className="pricing-cards">
        <div className="pricing-card">
          <div className="pricing-header">
            <h3>Free</h3>
            <div className="price">₹0</div>
            <span className="period">per month</span>
          </div>
          <ul className="features">
            <li>✓ Basic AI assistance</li>
            <li>✓ Limited chat history</li>
            <li>✓ Text input only</li>
            <li>✓ Standard response time</li>
          </ul>
          <button className="pricing-btn free-btn">Get Started</button>
        </div>

        <div className="pricing-card popular">
          <div className="popular-badge">Most Popular</div>
          <div className="pricing-header">
            <h3>Pro</h3>
            <div className="price">₹25</div>
            <span className="period">per month</span>
          </div>
          <ul className="features">
            <li>✓ Advanced AI assistance</li>
            <li>✓ Unlimited chat history</li>
            <li>✓ Image upload support</li>
            <li>✓ Voice input support</li>
            <li>✓ Priority response time</li>
            <li>✓ Reading assistance</li>
          </ul>
          <button className="pricing-btn pro-btn">Upgrade to Pro</button>
        </div>

        <div className="pricing-card">
          <div className="pricing-header">
            <h3>Ultra</h3>
            <div className="price">₹49</div>
            <span className="period">per month</span>
          </div>
          <ul className="features">
            <li>✓ Premium AI assistance</li>
            <li>✓ Unlimited everything</li>
            <li>✓ Image & voice support</li>
            <li>✓ Fastest response time</li>
            <li>✓ Advanced reading tools</li>
            <li>✓ Priority support</li>
            <li>✓ Custom integrations</li>
          </ul>
          <button className="pricing-btn ultra-btn">Go Ultra</button>
        </div>
      </div>
    </div>
  );
};

// Account Component
const Account = () => {
  return (
    <div className="account-container">
      <div className="account-header">
        <div className="avatar">
          <User size={48} />
        </div>
        <h2>Student Account</h2>
        <p>student@documentary.industry</p>
      </div>
      
      <div className="account-stats">
        <div className="stat-card">
          <div className="stat-value">127</div>
          <div className="stat-label">Conversations</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">Pro</div>
          <div className="stat-label">Current Plan</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">23 days</div>
          <div className="stat-label">Days Left</div>
        </div>
      </div>

      <div className="account-settings">
        <h3>Settings</h3>
        <div className="setting-item">
          <span>Notification Preferences</span>
          <button className="toggle-btn">On</button>
        </div>
        <div className="setting-item">
          <span>Dark Mode</span>
          <button className="toggle-btn active">On</button>
        </div>
        <div className="setting-item">
          <span>Language</span>
          <select className="lang-select">
            <option>English</option>
            <option>Hindi</option>
            <option>Spanish</option>
          </select>
        </div>
      </div>

      <button className="logout-btn">Logout</button>
    </div>
  );
};

// Chat Component
const Chat = ({ addHistory }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: 'Hello! I\'m your AI assistant from Documentary Industry. I can help you with reading, research, and solving academic problems. How can I assist you today?',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const messagesEndRef = useRef(null);
  const fileInputRef = useRef(null);
  const mediaRecorderRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!inputValue.trim() && !selectedImage) return;

    const newUserMessage = {
      id: messages.length + 1,
      type: 'user',
      content: inputValue,
      image: selectedImage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, newUserMessage]);
    
    // Add to history
    if (addHistory) {
      addHistory({
        id: Date.now(),
        preview: inputValue.substring(0, 50) || 'Image query',
        timestamp: new Date(),
        messageCount: 1
      });
    }

    setInputValue('');
    setSelectedImage(null);

    // Simulate bot response
    setTimeout(() => {
      const botResponse = {
        id: messages.length + 2,
        type: 'bot',
        content: 'Thank you for your question! As an AI assistant designed for students, I can help you break down complex topics, summarize readings, solve problems step-by-step, and provide explanations tailored to your learning style. What specific topic would you like to explore?',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botResponse]);
    }, 1000);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const toggleRecording = async () => {
    if (isRecording) {
      // Stop recording
      if (mediaRecorderRef.current) {
        mediaRecorderRef.current.stop();
      }
      setIsRecording(false);
      
      // Simulate transcribed text
      setInputValue(prev => prev + ' This is a simulated voice transcription.');
    } else {
      // Start recording
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        mediaRecorderRef.current = new MediaRecorder(stream);
        
        mediaRecorderRef.current.ondataavailable = (event) => {
          // Handle audio data
        };

        mediaRecorderRef.current.start();
        setIsRecording(true);
      } catch (err) {
        alert('Microphone access denied. Please enable microphone permissions in your browser settings.');
      }
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="chat-container">
      <div className="messages-area">
        {messages.map((message) => (
          <div key={message.id} className={`message ${message.type}`}>
            <div className="message-avatar">
              {message.type === 'bot' ? (
                <Sparkles size={20} />
              ) : (
                <User size={20} />
              )}
            </div>
            <div className="message-content">
              {message.image && (
                <img src={message.image} alt="Uploaded" className="message-image" />
              )}
              <p>{message.content}</p>
              <span className="message-time">
                {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="input-area">
        {selectedImage && (
          <div className="image-preview">
            <img src={selectedImage} alt="Preview" />
            <button onClick={() => setSelectedImage(null)} className="remove-image">
              <X size={16} />
            </button>
          </div>
        )}
        
        <div className="input-controls">
          <button 
            className="control-btn image-btn"
            onClick={() => fileInputRef.current?.click()}
            title="Upload Image"
          >
            <ImageIcon size={20} />
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            style={{ display: 'none' }}
          />
          
          <button 
            className={`control-btn mic-btn ${isRecording ? 'recording' : ''}`}
            onClick={toggleRecording}
            title="Voice Input"
          >
            {isRecording ? <StopCircle size={20} /> : <Mic size={20} />}
          </button>
        </div>

        <textarea
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Ask me anything about your studies..."
          rows={1}
        />
        
        <button className="send-btn" onClick={handleSend}>
          <Send size={20} />
        </button>
      </div>
    </div>
  );
};

// Sidebar Component
const Sidebar = ({ currentPage, setCurrentPage, chatHistory, setShowHistory }) => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <div className="sidebar">
        <div className="sidebar-header">
          <h1 className="logo">Documentary Industry</h1>
          <p className="tagline">AI Student Assistant</p>
        </div>

        <nav className="sidebar-nav">
          <Link 
            to="/" 
            className={`nav-item ${location.pathname === '/' ? 'active' : ''}`}
          >
            <MessageSquare size={20} />
            <span>Chat</span>
          </Link>
          
          <button 
            className={`nav-item ${location.pathname === '/pricing' ? 'active' : ''}`}
            onClick={() => setCurrentPage('pricing')}
          >
            <CreditCard size={20} />
            <span>Pricing</span>
          </button>
          
          <button 
            className={`nav-item ${location.pathname === '/account' ? 'active' : ''}`}
            onClick={() => setCurrentPage('account')}
          >
            <User size={20} />
            <span>Account</span>
          </button>
          
          <button 
            className="nav-item history-toggle"
            onClick={() => setShowHistory(true)}
          >
            <History size={20} />
            <span>History</span>
          </button>
        </nav>

        <div className="sidebar-footer">
          <div className="feature-highlight">
            <Brain size={24} />
            <div>
              <strong>Smart Learning</strong>
              <p>Personalized assistance</p>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu Toggle */}
      <button 
        className="mobile-menu-toggle"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      >
        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>
    </>
  );
};

// History Panel Component
const HistoryPanel = ({ isOpen, onClose, chatHistory, clearHistory }) => {
  return (
    <div className={`history-panel ${isOpen ? 'open' : ''}`}>
      <div className="history-header">
        <h2>Chat History</h2>
        <button className="close-btn" onClick={onClose}>
          <X size={20} />
        </button>
      </div>
      
      {chatHistory.length > 0 ? (
        <>
          <div className="history-list">
            {chatHistory.map((chat) => (
              <div key={chat.id} className="history-item">
                <BookOpen size={18} />
                <div className="history-info">
                  <p className="history-preview">{chat.preview}</p>
                  <span className="history-date">
                    {chat.timestamp.toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <button className="clear-history-btn" onClick={clearHistory}>
            Clear All History
          </button>
        </>
      ) : (
        <div className="empty-history">
          <History size={48} />
          <p>No chat history yet</p>
          <span>Start a conversation to see it here</span>
        </div>
      )}
    </div>
  );
};

// Main App Component
function App() {
  const [currentPage, setCurrentPage] = useState('chat');
  const [showHistory, setShowHistory] = useState(false);
  const [chatHistory, setChatHistory] = useState([]);

  const addHistory = (chat) => {
    setChatHistory(prev => [chat, ...prev]);
  };

  const clearHistory = () => {
    setChatHistory([]);
  };

  return (
    <Router>
      <div className="app">
        <Sidebar 
          currentPage={currentPage} 
          setCurrentPage={setCurrentPage}
          chatHistory={chatHistory}
          setShowHistory={setShowHistory}
        />
        
        <HistoryPanel 
          isOpen={showHistory} 
          onClose={() => setShowHistory(false)}
          chatHistory={chatHistory}
          clearHistory={clearHistory}
        />

        <main className="main-content">
          {currentPage === 'chat' && <Chat addHistory={addHistory} />}
          {currentPage === 'pricing' && <Pricing />}
          {currentPage === 'account' && <Account />}
        </main>
      </div>
    </Router>
  );
}

export default App;
