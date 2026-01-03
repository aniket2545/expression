import { useState, useEffect, useCallback } from "react";
import "../styles/Admin.css";

export default function Admin() {
  const [token, setToken] = useState(localStorage.getItem("adminToken") || "");
  const [user, setUser] = useState(localStorage.getItem("adminUser") || "");
  const [password, setPassword] = useState("");
  const [files, setFiles] = useState({
    expression: null,
    invicta: null,
    novatos: null,
  });
  const [messages, setMessages] = useState([]);

  const login = async () => {
    const res = await fetch("http://localhost:4000/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    const data = await res.json();
    if (data.token) {
      localStorage.setItem("adminToken", data.token);
      localStorage.setItem("adminUser", data.user);
      setToken(data.token);
      setUser(data.user);
    } else {
      alert("Invalid password");
    }
  };

  const logout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminUser");
    setToken("");
    setUser("");
    setPassword("");
    setMessages([]);
  };

  const upload = async (fest) => {
    const formData = new FormData();
    formData.append("image", files[fest]);
    await fetch(`http://localhost:4000/admin/upload/${fest}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    });
    alert(`${fest} upload complete`);
  };

  const loadMessages = useCallback(async () => {
    try {
      const res = await fetch("http://localhost:4000/admin/messages", {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (!res.ok) return setMessages([]);
      const data = await res.json();
      setMessages(Array.isArray(data) ? data : []);
    } catch {
      setMessages([]);
    }
  }, [token]);

  const deleteMessage = async (id) => {
    try {
      const res = await fetch(`http://localhost:4000/admin/messages/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (!res.ok || !data.success) return alert(data.error || "Delete failed");
      setMessages(prev => prev.filter(m => m._id !== id));
    } catch {
      alert("Network error deleting message");
    }
  };

  useEffect(() => {
    if (token) loadMessages();
  }, [token, loadMessages]);

  if (!token) {
    return (
      <div className="admin-login">
        <h2>Admin Login</h2>
        <input
          type="password"
          placeholder="Enter admin password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button onClick={login}>Login</button>
      </div>
    );
  }

  return (
    <div className="admin-page">
      <div className="admin-nav">
        <span className="admin-user">Logged in as <b>{user}</b></span>
        <button className="logout-btn" onClick={logout}>Logout</button>
      </div>

      <h1>Upload Fest Media</h1>
      <div className="upload-grid">
        {["expression", "invicta", "novatos"].map((fest) => (
          <div key={fest} className={`upload-card ${fest}`}>
            <h2>{fest.toUpperCase()}</h2>
            <form onSubmit={(e) => { e.preventDefault(); upload(fest); }}>
              <input
                type="file"
                required
                onChange={(e) => setFiles({ ...files, [fest]: e.target.files[0] })}
              />
              <button type="submit">Upload</button>
            </form>
          </div>
        ))}
      </div>

      <h1>Contact Messages</h1>
      <div className="messages-list">
        {messages.length === 0 && <p>No messages yet.</p>}
        {messages.map((m) => (
          <div key={m._id} className="message-card">
            <div className="message-header">
              <b>{m.name}</b> ({m.email})
              <span className="message-date">{new Date(m.date).toLocaleString()}</span>
            </div>
            <p className="message-body">{m.message}</p>
            <div className="message-actions">
              <a
                className="reply-message"
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(m.email)}&su=${encodeURIComponent("Re: Your message to Exnovicta")}&body=${encodeURIComponent(`Hi ${m.name},\n\nThanks for reaching out!\n`)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Reply
              </a>
              <button className="delete-message" onClick={() => deleteMessage(m._id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
