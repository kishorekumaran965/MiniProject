import { useEffect, useState, useRef } from 'react';
import { getAllUsers } from '../api/usersApi';
import { getConversation, sendMessage, markMessageAsRead } from '../api/messagesApi';
import { useAuth } from '../context/AuthContext';

export default function MessagesPage() {
    const { user } = useAuth();
    const [users, setUsers] = useState([]);
    const [selectedUser, setSelectedUser] = useState(null);
    const [messages, setMessages] = useState([]);
    const [text, setText] = useState('');
    const [sending, setSending] = useState(false);
    const bottomRef = useRef(null);

    useEffect(() => {
        getAllUsers().then(r => setUsers(r.data.filter(u => u.id !== user?.id))).catch(() => { });
    }, [user]);

    useEffect(() => {
        if (!selectedUser) return;
        getConversation(selectedUser.id).then(r => {
            setMessages(r.data);
            r.data.forEach(m => { if (!m.read && m.receiverId === user?.id) markMessageAsRead(m.id).catch(() => { }); });
        }).catch(() => setMessages([]));
    }, [selectedUser, user]);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSend = async () => {
        if (!text.trim() || !selectedUser) return;
        setSending(true);
        try {
            const res = await sendMessage({ receiverId: selectedUser.id, content: text });
            setMessages(p => [...p, res.data]);
            setText('');
        } catch (err) {
            alert('Failed to send: ' + err.message);
        } finally { setSending(false); }
    };

    const handleKey = (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } };

    return (
        <div>
            <div className="page-header"><h1>💬 Messages</h1><p>Chat with other platform members</p></div>
            <div className="messages-page">
                {/* Contact List */}
                <div className="message-sidebar">
                    <h3>Contacts</h3>
                    {users.length === 0 ? (
                        <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>No other users found.</p>
                    ) : users.map(u => (
                        <div
                            key={u.id}
                            className={`msg-user-item ${selectedUser?.id === u.id ? 'active' : ''}`}
                            onClick={() => setSelectedUser(u)}
                        >
                            <div className="name">{u.name || u.email}</div>
                            <div className="email">{u.role}</div>
                        </div>
                    ))}
                </div>

                {/* Conversation */}
                <div className="message-main">
                    {selectedUser ? (
                        <>
                            <div className="message-header">
                                💬 {selectedUser.name || selectedUser.email}
                                <span style={{ fontSize: 12, color: 'var(--text-muted)', marginLeft: 8 }}>({selectedUser.role})</span>
                            </div>
                            <div className="message-list">
                                {messages.length === 0 ? (
                                    <div className="empty-state"><span className="empty-icon">💬</span><p>Start a conversation</p></div>
                                ) : messages.map(m => {
                                    const isMine = m.senderEmail === user?.email || m.senderId === user?.id;
                                    return (
                                        <div key={m.id} className={`message-bubble ${isMine ? 'sent' : 'received'}`}>
                                            <div>{m.content}</div>
                                            <div className="meta">
                                                {m.sentAt ? new Date(m.sentAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}
                                                {isMine && (m.read ? ' · ✓✓' : ' · ✓')}
                                            </div>
                                        </div>
                                    );
                                })}
                                <div ref={bottomRef} />
                            </div>
                            <div className="message-input-area">
                                <input
                                    placeholder="Type a message… (Enter to send)"
                                    value={text}
                                    onChange={e => setText(e.target.value)}
                                    onKeyDown={handleKey}
                                    disabled={sending}
                                />
                                <button className="btn btn-primary" onClick={handleSend} disabled={sending || !text.trim()}>
                                    {sending ? '⏳' : '➤'}
                                </button>
                            </div>
                        </>
                    ) : (
                        <div className="empty-state" style={{ flex: 1 }}>
                            <span className="empty-icon">💬</span>
                            <p>Select a contact to start chatting</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
