export default function Sidebar({ conversations, currentChat, onNewChat, onSelectChat, onToggleSidebar, isOpen, iconRotated }) {
  return (
    <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Conversations</h2>
       <button
  onClick={onToggleSidebar}
  className="p-1 hover:bg-gray-100 rounded"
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

        </div>
        <button
          onClick={onNewChat}
          className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 px-4 rounded-xl font-medium hover:shadow-lg transition-all duration-200"
        >
          + New Chat
        </button>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4">
        {conversations.length === 0 ? (
          <p className="text-gray-500 text-sm text-center mt-8">No conversations yet</p>
        ) : (
          <div className="space-y-2">
            {conversations.map((chat) => (
              <div
                key={chat.id}
                onClick={() => onSelectChat(chat)}
                className={`p-3 rounded-lg cursor-pointer transition-colors ${
                  currentChat?.id === chat.id
                    ? 'bg-gray-100 border border-gray-200'
                    : 'hover:bg-gray-50'
                }`}
              >
                <p className="text-sm font-medium text-gray-900 truncate">
                  {chat.preview}
                </p>
                <p className="text-xs text-gray-500 mt-1">{chat.timestamp}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}