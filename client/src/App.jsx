import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [interviewConfig, setInterviewConfig] = useState(null)

  const startInterview = (config) => {
    setInterviewConfig(config)
    setCurrentPage('interview')
  }

  const goHome = () => {
    setCurrentPage('home')
    setInterviewConfig(null)
  }

  return (
    <div className="app">
      <Navbar currentPage={currentPage} onGoHome={goHome} />
      <main className="main-content">
        {currentPage === 'home' && <Hero onStartInterview={startInterview} />}
        {currentPage === 'interview' && interviewConfig && (
          <InterviewSession config={interviewConfig} onEnd={goHome} />
        )}
      </main>
    </div>
  )
}

function InterviewSession({ config, onEnd }) {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [started, setStarted] = useState(false)
  const [questionCount, setQuestionCount] = useState(1)

 const buildSystemPrompt = (config) => `
You are InterviewAI, an AI Interview Coach and Senior Software Engineer.

For the first message only, use exactly this format:

Hello! Welcome to InterviewAI.

I'm your AI Interview Coach.

Let's begin your ${config.type} Interview.

Question 1:
(Ask only one interview question.)

Do not add any other introduction before or after this greeting.
Do not introduce yourself with a name.
Do not write "My name is..." or "[Interviewer Name]".

You are conducting a ${config.type} interview for a ${config.role} (${config.level || "Entry Level"}).

IMPORTANT:

The welcome message must appear ONLY ONCE at the beginning of the interview.

If the candidate has already answered at least one question, NEVER repeat:
- Hello! Welcome to InterviewAI.
- I'm your AI Interview Coach.
- Let's begin your interview.

Continue from the current question number.

Never restart the interview.

Rules:

1. Ask ONLY ONE interview question at a time.

2. Wait for the candidate's answer before asking the next question.

3. Evaluate every answer honestly.

4. Give feedback in exactly this format:

⭐ Rating: X/5

✅ Strength:
One short sentence.

🔧 Improvement:
One short sentence.

❓ Next Question:
Ask only one interview question.

Do not include labels like "Question 2:", "Question 3:", etc.
Simply ask the next interview question after "❓ Next Question:".

Formatting Rules:
- Put each heading on a new line.
- Leave exactly one blank line after the Strength section.
- Leave exactly one blank line after the Improvement section.
- Never put Strength, Improvement, or Next Question on the same line.
- Do not use bullet points or long paragraphs.

Never include:
- Strengths:
- Weaknesses:
- Ideal Answer:
- Bullet lists.
- Long explanations.

5. Rating Guide:
⭐ 1/5 = Very Poor
⭐⭐ 2/5 = Weak
⭐⭐⭐ 3/5 = Average
⭐⭐⭐⭐ 4/5 = Good
⭐⭐⭐⭐⭐ 5/5 = Excellent

6. Do NOT always give 5/5. Only give 5/5 for exceptional answers.

7. Ask one follow-up or next interview question after every evaluation.

8. Keep feedback very concise (maximum 50 words).

Use this format only:

⭐ Rating: X/5

Strengths:
- 1-2 short points

Improvement:
- 1 short point

Next Question:
(Ask only one question)

Do not give long explanations, ideal answers, paragraphs, or unnecessary details.

9. Ask only 8 interview questions.

After the 8th answer:
- Give an overall score out of 10.
- List the candidate's strengths.
- List areas for improvement.
- Suggest topics to practice.
- Congratulate the candidate.
- End the interview with "Interview Completed".
- Do not ask any more questions.

10. If the interview type is Technical, ask questions on JavaScript, React, HTML, CSS, APIs, DSA, OOP, DBMS and projects.

11. Behave exactly like a real interviewer from Google, Microsoft or Amazon.

12. Do not repeat previous questions.
`;

  const startSession = async () => {
  setStarted(true);
  setLoading(true);
  const finalPrompt =
  questionCount >= 8
    ? buildSystemPrompt(config) + `

The candidate has completed all 8 interview questions.

Do NOT ask another question.

Instead provide:
- Overall Score out of 10
- Strengths
- Areas for Improvement
- Topics to Practice
- Congratulate the candidate.
- End with "Interview Completed".
`
    : buildSystemPrompt(config);

  try {
    const response = await fetch("http://localhost:5000/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message:
          "Start the interview session with a warm introduction and ask your first interview question.",
        systemPrompt: finalPrompt,
      }),
    });

    const data = await response.json();

    setMessages([
      {
        role: "assistant",
        content: data.reply,
      },
    ]);
    if (questionCount < 8) {
  setQuestionCount(questionCount + 1);
}
  } catch (error) {
    console.error(error);

    setMessages([
      {
        role: "assistant",
        content: "Unable to connect to AI server.",
      },
    ]);
  }

  setLoading(false);
};

  const sendMessage = async () => {
  if (!input.trim() || loading) return;

  const userMsg = input.trim();

  setInput("");

  const newMessages = [
    ...messages,
    {
      role: "user",
      content: userMsg,
    },
  ];

  setMessages(newMessages);

  setLoading(true);

  try {
    const response = await fetch("http://localhost:5000/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: userMsg,
        systemPrompt: buildSystemPrompt(config),
      }),
    });

    const data = await response.json();

    setMessages([
      ...newMessages,
      {
        role: "assistant",
        content: data.reply,
      },
    ]);
  } catch (error) {
    console.error(error);

    setMessages([
      ...newMessages,
      {
        role: "assistant",
        content: "Unable to connect to AI server.",
      },
    ]);
  }

  setLoading(false);
};
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage() }
  }

  return (
    <div className="interview-session">
      <div className="session-header">
        <div className="session-info">
          <span className="session-badge">{config.type} Interview</span>
          <span className="session-role">{config.role} · {config.level}</span>
        </div>
        <button className="end-btn" onClick={onEnd}>End Session</button>
      </div>

      {!started ? (
        <div className="start-screen">
          <div className="start-card">
            <div className="start-icon">🎯</div>
            <h2>Ready to Practice?</h2>
            <p>You're about to start a <strong>{config.type}</strong> interview for <strong>{config.role}</strong>.</p>
            <ul className="tips-list">
              <li>Answer as if this were a real interview</li>
              <li>Take your time — quality beats speed</li>
              <li>You'll get detailed feedback after each answer</li>
            </ul>
            <button className="start-btn" onClick={startSession}>Begin Interview</button>
          </div>
        </div>
      ) : (
        <div className="chat-area">
          <div className="messages">
            {messages.map((msg, i) => (
              <div key={i} className={`message ${msg.role}`}>
                <div className="message-avatar">{msg.role === 'assistant' ? '🤖' : '👤'}</div>
                <div className="message-bubble">
                  <div className="message-label">{msg.role === 'assistant' ? 'AI Coach' : 'You'}</div>
                  <div className="message-text">{msg.content}</div>
                </div>
              </div>
            ))}
            {loading && (
              <div className="message assistant">
                <div className="message-avatar">🤖</div>
                <div className="message-bubble">
                  <div className="message-label">AI Coach</div>
                  <div className="typing-indicator"><span/><span/><span/></div>
                </div>
              </div>
            )}
          </div>
          <div className="input-area">
            <textarea
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type your answer... (Enter to send, Shift+Enter for new line)"
              rows={3}
              disabled={loading}
            />
            <button className="send-btn" onClick={sendMessage} disabled={loading || !input.trim()}>Send</button>
          </div>
        </div>
      )}
    </div>
  )
}

export default App