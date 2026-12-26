import { useState, useEffect, useRef } from "react";
import { Send } from "lucide-react";
import Header from "./components/Header";
import Welcome from "./components/Welcome";
import Sidebar from "./components/Sidebar";
import { sendQuestion } from "./services/api";
import translations from "./utils/translations";
import Message from "./components/Message";
import "./App.css";

function App() {
  const [chats, setChats] = useState([]);
  const [activeChat, setActiveChat] = useState(null);
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);

  const [sidebarOpen, setSidebarOpen] = useState(
    window.innerWidth > 768
  );

  const [language, setLanguage] = useState("en");

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  const messagesEnd = useRef(null);

  const currentChat = chats.find(
    chat => chat.id === activeChat
  );

  const t = translations[language];

  useEffect(() => {
    localStorage.setItem(
      "theme",
      darkMode ? "dark" : "light"
    );
  }, [darkMode]);

  useEffect(() => {
    messagesEnd.current?.scrollIntoView({
      behavior: "smooth"
    });
  }, [currentChat, loading]);

  function createChat() {
    setActiveChat(null);
    setQuestion("");

    if (window.innerWidth <= 768) {
      setSidebarOpen(false);
    }
  }

  function selectChat(id) {
    setActiveChat(id);
    setQuestion("");

    if (window.innerWidth <= 768) {
      setSidebarOpen(false);
    }
  }

  function deleteChat(id) {
    if (!window.confirm("Delete this conversation?")) {
      return;
    }

    setChats(old => old.filter(chat => chat.id !== id));

    if (activeChat === id) {
      setActiveChat(null);
      setQuestion("");
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!question.trim() || loading) return;

    const userQuestion = question.trim();
    const chatId = activeChat || crypto.randomUUID();

    const userMessage = {
      role: "user",
      text: userQuestion
    };

    if (!activeChat) {
      const newChat = {
        id: chatId,
        title: userQuestion.slice(0, 40),
        messages: [userMessage]
      };

      setChats(old => [newChat, ...old]);
      setActiveChat(chatId);
    } else {
      setChats(old =>
        old.map(chat =>
          chat.id === chatId
            ? {
                ...chat,
                messages: [...chat.messages, userMessage]
              }
            : chat
        )
      );
    }

    setQuestion("");
    setLoading(chatId);

    try {
      const answer = await sendQuestion(userQuestion);

      setChats(old =>
        old.map(chat =>
          chat.id === chatId
            ? {
                ...chat,
                messages: [
                  ...chat.messages,
                  {
                    role: "assistant",
                    text: answer
                  }
                ]
              }
            : chat
        )
      );
    } catch {
      setChats(old =>
        old.map(chat =>
          chat.id === chatId
            ? {
                ...chat,
                messages: [
                  ...chat.messages,
                  {
                    role: "assistant",
                    text: "Unable to get a response. Please try again."
                  }
                ]
              }
            : chat
        )
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={`app-layout ${darkMode ? "dark" : ""}`}>

      {sidebarOpen && (
        <Sidebar
          chats={chats}
          activeChat={activeChat}
          createChat={createChat}
          selectChat={selectChat}
          deleteChat={deleteChat}
          toggleSidebar={() => setSidebarOpen(false)}
          language={t}
        />
      )}

      <main className="main-content">

        <Header
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          language={language}
          setLanguage={setLanguage}
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
        />

        <div className="chat-area">

          {!currentChat && (
            <Welcome
              language={language}
              setQuestion={setQuestion}
            />
          )}

          {currentChat?.messages.map((message, index) => (
  <Message
    key={index}
    message={message}
  />
))}

          {loading && loading === activeChat && (
            <div className="message assistant">
              Searching medical documents...
            </div>
          )}

          <div ref={messagesEnd} />

        </div>

        <div className="input-container">

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              value={question}
              placeholder={t.placeholder}
              onChange={e => setQuestion(e.target.value)}
              aria-label={t.placeholder}
              autoComplete="off"
            />

            <button
              type="submit"
              disabled={Boolean(loading) || !question.trim()}
              aria-label={t.send}
            >
              <Send size={20} />
            </button>

          </form>

          <p className="disclaimer">
            For educational purposes only. Consult a healthcare
            professional for medical advice. Avoid sharing personal
            medical information.
          </p>

        </div>

      </main>

    </div>
  );
}

export default App;