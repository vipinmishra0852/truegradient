export default function WelcomeScreen({ onStartChat }) {
  const suggestions = [
    "Explain quantum computing in simple terms",
    "Write a Python function to sort a list",
    "What are the benefits of meditation?",
    "Help me plan a weekend trip to Paris"
  ];

  const handleSuggestionClick = (suggestion) => {
    onStartChat(suggestion);
  };

  return (
    <div className="flex-1 flex items-center justify-center p-8">
      <div className="max-w-2xl w-full text-center">
        <h1 className="text-3xl font-semibold text-gray-900 mb-4">
          Welcome to AI Chat
        </h1>
        <p className="text-gray-600 mb-12 text-lg">
          Start a conversation with our AI assistant. Ask questions, get help with tasks, or explore ideas together.
        </p>
        
        <div className="grid grid-cols-2 gap-4">
          {suggestions.map((suggestion, index) => (
            <div
              key={index}
              onClick={() => handleSuggestionClick(suggestion)}
              className="p-4 border border-gray-200 rounded-xl cursor-pointer hover:shadow-md hover:border-gray-300 transition-all duration-200 text-left"
            >
              <p className="text-gray-700 text-sm">{suggestion}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}