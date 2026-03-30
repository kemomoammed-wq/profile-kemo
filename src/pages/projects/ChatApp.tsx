import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Send, Search, Phone, Video, MoreVertical, Smile, Paperclip, Check, CheckCheck, Circle, Mic, Settings, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const contacts = [
  { id: 1, name: "Ahmed Ali", avatar: "👨‍💼", lastMsg: "See you tomorrow!", time: "2m", unread: 3, online: true },
  { id: 2, name: "Sara Mohamed", avatar: "👩‍💻", lastMsg: "The design looks great 🔥", time: "15m", unread: 1, online: true },
  { id: 3, name: "Omar Hassan", avatar: "👨‍🎓", lastMsg: "Thanks for the help!", time: "1h", unread: 0, online: false },
  { id: 4, name: "Nora Khalid", avatar: "👩‍🎨", lastMsg: "Let me check the files...", time: "3h", unread: 0, online: true },
  { id: 5, name: "Youssef Adel", avatar: "👨‍🔬", lastMsg: "Meeting at 3 PM", time: "5h", unread: 0, online: false },
  { id: 6, name: "Team Project", avatar: "👥", lastMsg: "Omar: I'll handle the API", time: "1d", unread: 12, online: false },
  { id: 7, name: "Layla Ahmed", avatar: "👩‍⚕️", lastMsg: "Sounds good!", time: "2d", unread: 0, online: false },
  { id: 8, name: "Hassan Ibrahim", avatar: "👨‍🏫", lastMsg: "Check your email", time: "3d", unread: 0, online: true },
];

const chatMessages: Record<number, Array<{id: number; text: string; sender: string; time: string; status: string}>> = {
  1: [
    { id: 1, text: "Hey! How's the project?", sender: "other", time: "10:30 AM", status: "read" },
    { id: 2, text: "Going great! Almost done 🚀", sender: "me", time: "10:32 AM", status: "read" },
    { id: 3, text: "Can I see a preview?", sender: "other", time: "10:33 AM", status: "read" },
    { id: 4, text: "Sure! Give me 5 minutes", sender: "me", time: "10:34 AM", status: "read" },
    { id: 5, text: "See you tomorrow!", sender: "other", time: "10:35 AM", status: "read" },
  ],
  2: [
    { id: 1, text: "Hey Karim! How's the project going?", sender: "other", time: "10:30 AM", status: "read" },
    { id: 2, text: "Going great! Almost done with the frontend 🚀", sender: "me", time: "10:32 AM", status: "read" },
    { id: 3, text: "That's awesome! Can you show me a preview?", sender: "other", time: "10:33 AM", status: "read" },
    { id: 4, text: "Sure! I'll send you the link in a few minutes", sender: "me", time: "10:35 AM", status: "read" },
    { id: 5, text: "Here it is: https://shopflow-demo.app", sender: "me", time: "10:38 AM", status: "read" },
    { id: 6, text: "The design looks great 🔥", sender: "other", time: "10:40 AM", status: "read" },
    { id: 7, text: "Thanks! I used Framer Motion for the animations", sender: "me", time: "10:42 AM", status: "delivered" },
  ],
  3: [
    { id: 1, text: "Can you help me with Flutter?", sender: "other", time: "9:00 AM", status: "read" },
    { id: 2, text: "Of course! What do you need?", sender: "me", time: "9:05 AM", status: "read" },
    { id: 3, text: "How do I manage state with Riverpod?", sender: "other", time: "9:10 AM", status: "read" },
    { id: 4, text: "I'll send you a tutorial link 📚", sender: "me", time: "9:15 AM", status: "read" },
    { id: 5, text: "Thanks for the help!", sender: "other", time: "9:30 AM", status: "read" },
  ],
};

const quickReplies = ["That's great! 👍", "I'll check it out", "Let's discuss later", "On my way! 🏃", "Sure thing ✅"];
const autoReplies = ["That's great! 👍", "I'll check it out", "Awesome work! 🔥", "Let me think about it...", "Sounds good to me!", "Can you send more details?", "Perfect! 🎯", "I agree 💯"];

const ChatApp = () => {
  const [selectedContact, setSelectedContact] = useState(contacts[1]);
  const [messages, setMessages] = useState(chatMessages[2] || []);
  const [newMsg, setNewMsg] = useState("");
  const [showChat, setShowChat] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showEmoji, setShowEmoji] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const emojis = ["😀", "😂", "❤️", "🔥", "👍", "🎉", "😎", "🤔", "💪", "✨", "🚀", "💯", "👏", "🙏", "😍", "🤩"];

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  const selectContact = (contact: typeof contacts[0]) => {
    setSelectedContact(contact);
    setMessages(chatMessages[contact.id] || []);
    setShowChat(true);
    setShowEmoji(false);
  };

  const sendMessage = (text?: string) => {
    const msgText = text || newMsg;
    if (!msgText.trim()) return;
    const newMessage = { id: messages.length + 1, text: msgText, sender: "me", time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }), status: "sent" };
    setMessages(prev => [...prev, newMessage]);
    setNewMsg("");
    setShowEmoji(false);

    // Typing indicator then reply
    setTimeout(() => setIsTyping(true), 800);
    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, {
        id: prev.length + 1, text: autoReplies[Math.floor(Math.random() * autoReplies.length)],
        sender: "other", time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }), status: "read"
      }]);
    }, 2500);
  };

  const filteredContacts = contacts.filter(c => c.name.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="h-screen bg-background flex flex-col">
      <header className="bg-card/80 backdrop-blur-xl border-b border-border/50 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link to="/#projects"><Button variant="ghost" size="icon"><ArrowLeft size={20} /></Button></Link>
          <div>
            <h1 className="text-lg font-black"><span className="text-primary">💬</span> QuickChat</h1>
            <p className="text-[10px] text-muted-foreground">{contacts.filter(c => c.online).length} online</p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon"><Users size={16} /></Button>
          <Button variant="ghost" size="icon"><Settings size={16} /></Button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Contacts */}
        <div className={`${showChat ? "hidden md:flex" : "flex"} flex-col w-full md:w-80 border-r border-border/50 bg-card/30`}>
          <div className="p-3 space-y-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={14} />
              <input value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-muted/50 border border-border/30 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" placeholder="Search chats..." />
            </div>
            <div className="flex gap-2">
              {["All", "Unread", "Groups"].map(f => (
                <button key={f} className="px-3 py-1 rounded-lg text-[10px] font-bold bg-muted/50 text-muted-foreground hover:text-foreground transition-colors">{f}</button>
              ))}
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {filteredContacts.map((contact) => (
              <motion.div key={contact.id} whileTap={{ scale: 0.98 }} onClick={() => selectContact(contact)} className={`flex items-center gap-3 px-4 py-3.5 cursor-pointer transition-colors border-b border-border/10 hover:bg-muted/20 ${selectedContact.id === contact.id ? "bg-primary/5 border-l-2 border-l-primary" : ""}`}>
                <div className="relative flex-shrink-0">
                  <span className="text-3xl block">{contact.avatar}</span>
                  {contact.online && <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-background" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-foreground truncate">{contact.name}</h4>
                    <span className="text-[10px] text-muted-foreground flex-shrink-0">{contact.time}</span>
                  </div>
                  <div className="flex items-center justify-between mt-0.5">
                    <p className="text-xs text-muted-foreground truncate">{contact.lastMsg}</p>
                    {contact.unread > 0 && <span className="w-5 h-5 rounded-full bg-primary text-[10px] text-primary-foreground flex items-center justify-center font-bold flex-shrink-0 ml-2">{contact.unread}</span>}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className={`${showChat ? "flex" : "hidden md:flex"} flex-col flex-1`}>
          <div className="flex items-center justify-between px-4 py-3 border-b border-border/50 bg-card/50 backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setShowChat(false)}><ArrowLeft size={18} /></Button>
              <div className="relative">
                <span className="text-2xl">{selectedContact.avatar}</span>
                {selectedContact.online && <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-background" />}
              </div>
              <div>
                <h4 className="text-sm font-bold text-foreground">{selectedContact.name}</h4>
                <p className="text-[10px] text-green-500 flex items-center gap-1">
                  {isTyping ? <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-primary italic">typing...</motion.span> : selectedContact.online ? <><Circle size={6} className="fill-green-500" /> Online</> : <span className="text-muted-foreground">Last seen {selectedContact.time} ago</span>}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-0.5">
              <Button variant="ghost" size="icon"><Phone size={16} /></Button>
              <Button variant="ghost" size="icon"><Video size={16} /></Button>
              <Button variant="ghost" size="icon"><MoreVertical size={16} /></Button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-2" style={{ backgroundImage: "radial-gradient(circle at 50% 50%, hsl(var(--muted) / 0.3) 0%, transparent 100%)" }}>
            <div className="text-center py-2"><span className="text-[10px] text-muted-foreground bg-muted/50 px-3 py-1 rounded-full">Today</span></div>
            <AnimatePresence>
              {messages.map((msg) => (
                <motion.div key={msg.id} initial={{ opacity: 0, y: 10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.2 }} className={`flex ${msg.sender === "me" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[75%] px-4 py-2.5 text-sm relative group ${msg.sender === "me" ? "bg-primary text-primary-foreground rounded-2xl rounded-br-sm" : "bg-card border border-border/50 text-foreground rounded-2xl rounded-bl-sm"}`}>
                    <p>{msg.text}</p>
                    <div className={`flex items-center justify-end gap-1 mt-1 ${msg.sender === "me" ? "text-primary-foreground/50" : "text-muted-foreground/50"}`}>
                      <span className="text-[9px]">{msg.time}</span>
                      {msg.sender === "me" && (msg.status === "read" ? <CheckCheck size={12} className="text-primary-foreground/70" /> : <Check size={12} />)}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            {/* Typing indicator */}
            <AnimatePresence>
              {isTyping && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex justify-start">
                  <div className="px-4 py-3 bg-card border border-border/50 rounded-2xl rounded-bl-sm flex items-center gap-1">
                    <motion.span animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1, repeat: Infinity, delay: 0 }} className="w-2 h-2 rounded-full bg-muted-foreground" />
                    <motion.span animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1, repeat: Infinity, delay: 0.2 }} className="w-2 h-2 rounded-full bg-muted-foreground" />
                    <motion.span animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1, repeat: Infinity, delay: 0.4 }} className="w-2 h-2 rounded-full bg-muted-foreground" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Replies */}
          <div className="px-3 pt-2 flex gap-2 overflow-x-auto">
            {quickReplies.map(qr => (
              <button key={qr} onClick={() => sendMessage(qr)} className="px-3 py-1.5 rounded-full bg-muted/50 border border-border/30 text-[10px] font-bold text-muted-foreground hover:text-primary hover:border-primary/30 transition-all whitespace-nowrap flex-shrink-0">{qr}</button>
            ))}
          </div>

          {/* Emoji Picker */}
          <AnimatePresence>
            {showEmoji && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="px-3 overflow-hidden">
                <div className="grid grid-cols-8 gap-1 p-3 rounded-xl bg-card border border-border/50">
                  {emojis.map(e => (
                    <button key={e} onClick={() => setNewMsg(prev => prev + e)} className="text-xl p-1.5 rounded-lg hover:bg-muted/50 transition-colors">{e}</button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Input */}
          <div className="p-3 border-t border-border/50 bg-card/50 backdrop-blur-sm">
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" className="flex-shrink-0" onClick={() => setShowEmoji(!showEmoji)}><Smile size={18} className={showEmoji ? "text-primary" : ""} /></Button>
              <Button variant="ghost" size="icon" className="flex-shrink-0"><Paperclip size={18} /></Button>
              <input value={newMsg} onChange={(e) => setNewMsg(e.target.value)} onKeyDown={(e) => e.key === "Enter" && sendMessage()} className="flex-1 px-4 py-2.5 rounded-xl bg-muted/50 border border-border/30 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" placeholder="Type a message..." />
              {newMsg.trim() ? (
                <Button size="icon" className="rounded-xl flex-shrink-0" onClick={() => sendMessage()}><Send size={16} /></Button>
              ) : (
                <Button variant="ghost" size="icon" className="flex-shrink-0"><Mic size={18} /></Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatApp;