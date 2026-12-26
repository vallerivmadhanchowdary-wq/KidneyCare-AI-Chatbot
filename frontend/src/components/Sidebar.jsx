import { useState } from "react";
import {
  Plus,
  Search,
  MessageSquare,
  Trash2,
  HeartPulse,
  PanelLeft
} from "lucide-react";

function Sidebar({
  chats,
  activeChat,
  createChat,
  selectChat,
  deleteChat,
  toggleSidebar,
  language
}) {
  const [search, setSearch] = useState("");

  const filteredChats = chats.filter(chat =>
    chat.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="logo">
          <HeartPulse size={32} />
          <h2>KidneyCare AI</h2>
        </div>

        <button
          className="icon-btn"
          onClick={toggleSidebar}
          aria-label="Close sidebar"
        >
          <PanelLeft size={20} />
        </button>
      </div>

      <button className="new-chat" onClick={createChat}>
        <Plus size={20} />
        {language.newChat}
      </button>

      <div className="search-box">
        <Search size={18} />

        <input
          type="text"
          placeholder="Search chats..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      <div className="history-section">
        <h3>{language.history}</h3>

        {filteredChats.length === 0 && (
          <p className="empty-history">No conversations found</p>
        )}

        {filteredChats.map(chat => (
          <div
            key={chat.id}
            className={`history-item ${
              activeChat === chat.id ? "active" : ""
            }`}
          >
            <button
              className="chat-title"
              onClick={() => selectChat(chat.id)}
            >
              <MessageSquare size={17} />
              <span>{chat.title}</span>
            </button>

            <button
              className="delete-btn"
              aria-label="Delete conversation"
              onClick={() => deleteChat(chat.id)}
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>

      <div className="sidebar-footer">
        <p>KidneyCare AI</p>
        <small>CKD Awareness Assistant</small>
      </div>
    </aside>
  );
}

export default Sidebar;