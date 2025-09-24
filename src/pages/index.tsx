import ChatInterface from "../components/ChatInterface";

export default function Home() {
  const handleSendMessage = (message: string) => {
    console.log("AI response:", message);
    // Here you can add additional logic for processing AI response
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 dark:text-white mb-4">
            AI Chat Interface
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-6">
            Chat with artificial intelligence. Ask questions, get answers and
            learn new things!
          </p>

          {/* Portfolio Information */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8 max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
              Portfolio - Viktor Andreichenko
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              This is a portfolio project by Viktor Andreichenko. You can test
              communication with ChatGPT. Testing is limited to the free
              version, so the list of questions is restricted now.
            </p>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Choose a question from this list:
            </p>
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-left">
                <div className="space-y-2">
                  <p className="text-blue-800 dark:text-blue-200 font-medium text-sm">
                    • hello
                  </p>
                  <p className="text-blue-800 dark:text-blue-200 font-medium text-sm">
                    • what&apos;s your name
                  </p>
                  <p className="text-blue-800 dark:text-blue-200 font-medium text-sm">
                    • what can you do
                  </p>
                  <p className="text-blue-800 dark:text-blue-200 font-medium text-sm">
                    • programming
                  </p>
                </div>
                <div className="space-y-2">
                  <p className="text-blue-800 dark:text-blue-200 font-medium text-sm">
                    • react
                  </p>
                  <p className="text-blue-800 dark:text-blue-200 font-medium text-sm">
                    • typescript
                  </p>
                  <p className="text-blue-800 dark:text-blue-200 font-medium text-sm">
                    • next.js
                  </p>
                  <p className="text-blue-800 dark:text-blue-200 font-medium text-sm">
                    • any other message
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <ChatInterface
          onSendMessage={handleSendMessage}
          placeholder="Enter your message for AI..."
          buttonText="Send"
        />
      </div>
    </div>
  );
}
