import React, { useState, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Send, Search } from 'lucide-react';
import { sendMessage, setActiveChatUser } from '../store/appSlice'; // Adjust path

const Mychat = () => {
  const dispatch = useDispatch();
  const [inputText, setInputText] = useState("");

  // 1. Get data from Redux
  const { users, messages, user: currentUser, activeChatUser } = useSelector((state) => state.app);

  // 2. Identify the active contact details
  const activeContact = useMemo(() => 
    users.find(u => u.id === activeChatUser), 
    [users, activeChatUser]
  );

  // 3. Filter messages between Current User and Active Contact
  const chatMessages = useMemo(() => {
    if (!activeChatUser || !currentUser) return [];
    return messages.filter(m => 
      (m.senderId === currentUser.id && m.receiverId === activeChatUser) ||
      (m.senderId === activeChatUser && m.receiverId === currentUser.id)
    ).sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
  }, [messages, currentUser, activeChatUser]);

  // 4. Handle Sending Message
  const handleSend = () => {
    if (!inputText.trim() || !activeChatUser || !currentUser) return;

    dispatch(sendMessage({
      senderId: currentUser.id,
      receiverId: activeChatUser,
      text: inputText
    }));
    
    setInputText("");
  };

  return (
    <div className="flex flex-col h-screen bg-gray-100">
      <div className="flex flex-1 overflow-hidden mt-20 mb-4 mx-4 shadow-2xl rounded-2xl border border-gray-200 bg-white">
        
        {/* Sidebar - Contacts List */}
        <div className="hidden md:flex flex-col w-80 lg:w-96 border-r border-gray-100 bg-white">
          <div className="p-5 border-b border-gray-50">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Messages</h2>
            <div className="relative">
              <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
              <input 
                type="text" 
                placeholder="Rechercher..." 
                className="w-full pl-10 pr-4 py-2 bg-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm" 
              />
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto">
            {users.filter(u => u.id !== currentUser?.id).map(contact => (
              <div 
                key={contact.id} 
                onClick={() => dispatch(setActiveChatUser(contact.id))}
                className={`flex items-center gap-3 p-4 cursor-pointer transition-colors border-b border-gray-50
                  ${activeChatUser === contact.id ? 'bg-blue-50/50 border-l-4 border-l-blue-500' : 'hover:bg-gray-50'}`}
              >
                <div className="relative">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold shadow-md overflow-hidden">
                    {contact.avatar ? <img src={contact.avatar} alt={contact.name} /> : contact.name[0]}
                  </div>
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-semibold text-gray-900 truncate">{contact.name}</span>
                  </div>
                  <p className="text-sm text-gray-500 truncate">Cliquez pour discuter</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Window */}
        <div className="flex flex-1 flex-col bg-white">
          {activeContact ? (
            <>
              {/* Header */}
              <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-white/50 backdrop-blur-sm">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold overflow-hidden">
                    {activeContact.avatar ? <img src={activeContact.avatar} alt="" /> : activeContact.name[0]}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 leading-tight">{activeContact.name}</h3>
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                      <span className="text-xs text-green-600 font-medium">En ligne</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50/30">
                {chatMessages.map((msg) => {
                  const isMe = msg.senderId === currentUser?.id;
                  return (
                    <div key={msg.id} className={`flex flex-col gap-1 max-w-[75%] ${isMe ? 'self-end items-end' : ''}`}>
                       <div className={`p-3.5 rounded-2xl shadow-sm border ${
                         isMe 
                         ? 'bg-blue-600 border-blue-500 text-white rounded-tr-none' 
                         : 'bg-white border-gray-100 text-gray-700 rounded-tl-none'
                       } text-sm`}>
                         {msg.text}
                       </div>
                       <span className="text-[10px] text-gray-400 mx-1">
                         {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                       </span>
                    </div>
                  );
                })}
              </div>

              {/* Input Area */}
              <div className="p-4 bg-white border-t border-gray-100">
                <form 
                  onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                  className="flex items-center gap-2 bg-gray-100 rounded-2xl p-1.5 focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-100 transition-all"
                >
                  <input 
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder="Écrivez votre message..."
                    className="flex-1 bg-transparent border-none outline-none px-4 py-2 text-sm text-gray-700"
                  />
                  <button 
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white p-2.5 rounded-xl transition-all active:scale-95 shadow-lg shadow-blue-200"
                  >
                    <Send size={18} />
                  </button>
                </form>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-gray-400 flex-col gap-4">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center">
                <Search size={32} />
              </div>
              <p>Sélectionnez une conversation pour commencer</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Mychat;