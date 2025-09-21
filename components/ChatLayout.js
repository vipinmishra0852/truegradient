import { useState } from 'react';
import { useSelector } from 'react-redux';
import Sidebar from './Sidebar';
import ChatArea from './ChatArea';
import WelcomeScreen from './WelcomeScreen';
import Notification from './Notification';
import ProfileDropdown from './ProfileDropdown';
import ChatInput from './ChatInput';

export default function ChatLayout() {
  const [currentChat, setCurrentChat] = useState(null);
  const [conversations, setConversations] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [iconRotated, setIconRotated] = useState(false);
  const { user } = useSelector((state) => state.auth);

  const startNewChat = (initialMessage = null) => {
    const messages = initialMessage ? [
      { id: Date.now(), text: initialMessage, sender: 'user' },
      { id: Date.now() + 1, text: 'This is a demo response from the AI assistant.', sender: 'ai' }
    ] : [];
    
    const newChat = {
      id: Date.now(),
      messages,
      preview: initialMessage ? initialMessage.slice(0, 50) + (initialMessage.length > 50 ? '...' : '') : 'New conversation',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setConversations([newChat, ...conversations]);
    setCurrentChat(newChat);
  };

  const selectChat = (chat) => {
    setCurrentChat(chat);
  };

  const sendMessage = (message) => {
    if (!currentChat) return;
    
    const updatedChat = {
      ...currentChat,
      messages: [...currentChat.messages, 
        { id: Date.now(), text: message, sender: 'user' },
        { id: Date.now() + 1, text: 'This is a demo response from the AI assistant.', sender: 'ai' }
      ],
      preview: message.slice(0, 50) + (message.length > 50 ? '...' : '')
    };
    
    setCurrentChat(updatedChat);
    setConversations(conversations.map(c => c.id === currentChat.id ? updatedChat : c));
  };

  return (
    <div className="flex h-screen bg-white">
      {sidebarOpen && (
        <Sidebar 
          conversations={conversations}
          currentChat={currentChat}
          onNewChat={startNewChat}
          onSelectChat={selectChat}
          onToggleSidebar={() => {
            setIconRotated(!iconRotated);
            setSidebarOpen(false);
          }}
          iconRotated={iconRotated}
          isOpen={sidebarOpen}
        />
      )}
      {!sidebarOpen && (
        <button
          onClick={() => {
            setIconRotated(!iconRotated);
            setSidebarOpen(true);
          }}
          className="fixed top-4 left-4 z-10 p-2 bg-white border border-gray-200 rounded-lg shadow-sm hover:bg-gray-50"
        >
          {iconRotated ? (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
              <path d="m9 18 6-6-6-6"></path>
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
              <path d="m15 18-6-6 6-6"></path>
            </svg>
          )}
        </button>
      )}
      <div className="flex-1 flex flex-col">
        <div className="flex justify-end items-center p-4 border-b border-gray-200">
          <div className="flex items-center space-x-4">
            <Notification />
            <div className="text-sm font-medium text-gray-700">1,249 tokens</div>
            <ProfileDropdown user={{ 
              name: user?.username || 'User', 
              initial: user?.username?.charAt(0).toUpperCase() || 'U' 
            }} />
          </div>
        </div>
        <div className="flex-1 flex flex-col">
          {currentChat ? (
            <ChatArea chat={currentChat} onSendMessage={sendMessage} />
          ) : (
            <>
              <WelcomeScreen onStartChat={startNewChat} />
              <div className="border-t border-gray-200 p-4">
                <ChatInput onSendMessage={(message) => startNewChat(message)} />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}