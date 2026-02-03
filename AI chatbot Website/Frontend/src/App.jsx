import { useState, useRef, useEffect } from 'react'
import './App.css'

const COURSES = [
  {
    id: 1,
    title: 'Leadership Essentials',
    description: 'Build unshakeable confidence and lead with purpose. Essential skills for modern leaders.',
    duration: '6 weeks',
    level: 'Beginner',
    icon: '👑',
  },
  {
    id: 2,
    title: 'Communication Mastery',
    description: 'Master the art of persuasive communication and authentic connection.',
    duration: '4 weeks',
    level: 'All levels',
    icon: '💬',
  },
  {
    id: 3,
    title: 'Strategic Thinking',
    description: 'Develop razor-sharp strategic thinking and decision-making frameworks.',
    duration: '8 weeks',
    level: 'Intermediate',
    icon: '🎯',
  },
  {
    id: 4,
    title: 'Personal Branding',
    description: 'Craft a powerful personal brand that opens doors and builds influence.',
    duration: '5 weeks',
    level: 'Beginner',
    icon: '✨',
  },
  {
    id: 5,
    title: 'Negotiation Skills',
    description: 'Win-win outcomes through principled negotiation and emotional intelligence.',
    duration: '4 weeks',
    level: 'Intermediate',
    icon: '🤝',
  },
  {
    id: 6,
    title: 'Resilience & Growth',
    description: 'Turn setbacks into springboards. Build mental toughness and adaptability.',
    duration: '6 weeks',
    level: 'All levels',
    icon: '🌱',
  },
]





function App() {
  const [chatOpen, setChatOpen] = useState(false)
  const [messages, setMessages] = useState([
    { role: 'bot', text: "Hi! I'm the Iron Lady AI assistant. Ask me anything about our courses or programs." }
  ])
  const [inputValue, setInputValue] = useState('')
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    if (chatOpen) {
      inputRef.current?.focus()
    }
  }, [chatOpen])

 const handleSendMessage = async (e) => {
  e?.preventDefault()
  const trimmed = inputValue.trim()
  if (!trimmed) return

  setMessages(prev => [...prev, { role: 'user', text: trimmed }])
  setInputValue('')

  try {
    const res = await fetch("http://localhost:3000/ask", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        prompt: trimmed
      })
    })

    const data = await res.json()

    setMessages(prev => [
      ...prev,
      { role: 'bot', text: data.answer }
    ])

  } catch (error) {
    setMessages(prev => [
      ...prev,
      { role: 'bot', text: "Sorry, AI is not responding right now." }
    ])
  }
}


  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <div className="logo">Iron <span>Lady</span></div>
          <nav className="nav-links">
            <a href="#courses">Courses</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <section className="hero">
        <h1>Empower Your Journey</h1>
        <p>
          Iron Lady stands as a symbol of strength, confidence, and independence. We believe that empowered women empower the world. By creating equal opportunities, nurturing leadership, and encouraging innovation, we help women rise, lead, and succeed without limits.
        </p>
      </section>

      <section id="courses" className="courses-section">
        <h2 className="section-title">Our Courses</h2>
        <div className="courses-grid">
          {COURSES.map(course => (
            <article key={course.id} className="course-card">
              <div className="course-icon">{course.icon}</div>
              <h3>{course.title}</h3>
              <p>{course.description}</p>
              <div className="course-meta">
                <span>{course.duration}</span>
                <span>•</span>
                <span>{course.level}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer id="about" className="footer">
        <div className="footer-content">
          <div className="footer-brand">Iron <span>Lady</span></div>
          <nav className="footer-links">
            <a href="#courses">Courses</a>
            <a href="#about">About Us</a>
            <a href="#contact">Contact</a>
            <a href="#privacy">Privacy Policy</a>
          </nav>
          <p className="footer-copy">
            © {new Date().getFullYear()} Iron Lady. Empowering leaders, one step at a time.
          </p>
        </div>
      </footer>

      {/* Iron Lady Chatbot */}
      <button
        className={`chatbot-toggle ${chatOpen ? 'chatbot-toggle-open' : ''}`}
        onClick={() => setChatOpen(!chatOpen)}
        aria-label={chatOpen ? 'Close chat' : 'Open Iron Lady AI assistant'}
      >
        <span className="chatbot-toggle-icon">{chatOpen ? '✕' : '💬'}</span>
        {!chatOpen && <span className="chatbot-toggle-label">Iron Lady AI</span>}
      </button>

      {chatOpen && (
        <div className="chatbot-panel">
          <div className="chatbot-header">
            <h3><strong>Iron Lady</strong> AI Assistant</h3>
            <button
              className="chatbot-close"
              onClick={() => setChatOpen(false)}
              aria-label="Close chat"
            >
              ✕
            </button>
          </div>
          <div className="chat-messages">
            {messages.map((msg, i) => (
              <div key={i} className={`chat-message ${msg.role}`}>
                {msg.text}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
          <form className="chat-input-area" onSubmit={handleSendMessage}>
            <input
              ref={inputRef}
              type="text"
              className="chat-input"
              placeholder="Ask a question..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
            />
            <button type="submit" className="chat-send">Send</button>
          </form>
        </div>
      )}
    </div>
  )
}

export default App
