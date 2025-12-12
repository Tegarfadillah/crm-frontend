import { useState, useEffect, useRef } from "react";
import { X, Send, Sparkles, Mic, MicOff } from "lucide-react";
import { cn } from "@/lib/utils";

// Define types for ActionPlan and ExecutionResult if they are used elsewhere
// For now, I'll use any to avoid breaking the component if these types are not provided.

export function SebasAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [messages, setMessages] = useState<
    { role: "user" | "assistant"; content: string }[]
  >([]);
  const [isTyping, setIsTyping] = useState(false);
  const [isEnabled] = useState(() => {
    const saved = localStorage.getItem("sebas-enabled");
    return saved !== null ? saved === "true" : true;
  });
  const [isListening, setIsListening] = useState(false);
  const [recognition, setRecognition] = useState<any>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Listen for toggle events from Header
  useEffect(() => {
    const handleToggle = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
    };

    window.addEventListener("keydown", handleToggle);
    return () => window.removeEventListener("keydown", handleToggle);
  }, []);

  // Initialize voice recognition
  useEffect(() => {
    if ("webkitSpeechRecognition" in window || "SpeechRecognition" in window) {
      const SpeechRecognition =
        (window as any).webkitSpeechRecognition ||
        (window as any).SpeechRecognition;
      const recognitionInstance = new SpeechRecognition();
      recognitionInstance.continuous = false;
      recognitionInstance.interimResults = false;
      recognitionInstance.lang = "en-US";

      recognitionInstance.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInputValue(transcript); // Changed setInput to setInputValue
        setIsListening(false);
      };

      recognitionInstance.onerror = () => {
        setIsListening(false);
      };

      recognitionInstance.onend = () => {
        setIsListening(false);
      };

      setRecognition(recognitionInstance);
    }
  }, []);

  // Auto-focus input when opened
  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  const handleSend = async () => {
    const text = inputValue.trim();
    if (!text) return;

    setMessages((prev) => [...prev, { role: "user", content: text }]);
    setInputValue("");
    setIsTyping(true);

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "I'm Sebas, your AI assistant. Full capabilities coming soon!",
        },
      ]);
      setIsTyping(false);
    }, 1000);
  };

  const toggleVoiceRecognition = () => {
    if (!recognition) {
      alert(
        "Voice recognition is not supported in your browser. Please use Chrome or Edge."
      );
      return;
    }

    if (isListening) {
      recognition.stop();
      setIsListening(false);
    } else {
      recognition.start();
      setIsListening(true);
    }
  };

  if (!isEnabled) return null;

  return (
    <>
      {/* Trigger Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-400 hover:to-purple-400 text-white rounded-full shadow-lg shadow-blue-500/20 flex items-center justify-center transition-all z-40"
        >
          <Sparkles size={24} />
        </button>
      )}

      {/* Chat Panel */}
      {isOpen && (
        <div
          ref={panelRef}
          className="fixed bottom-6 right-6 w-96 h-[600px] bg-[#111] border border-[#333] rounded-2xl shadow-2xl flex flex-col z-40 overflow-hidden"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 border-b border-[#333] p-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="text-blue-400" size={20} />
              <span className="font-semibold text-white">Sebas AI</span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-gray-400 hover:text-white"
            >
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.length === 0 && (
              <div className="text-center mt-8 space-y-4">
                {/* Glassmorphic Welcome Card */}
                <div className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 backdrop-blur-md border border-blue-500/20 rounded-xl p-6 space-y-3">
                  <div className="flex items-center justify-center mb-3">
                    <Sparkles className="text-blue-400" size={32} />
                  </div>
                  <h3 className="text-lg font-semibold text-white">
                    Hi! I'm Sebas
                  </h3>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    Your AI-powered sales assistant. I can help you:
                  </p>
                  <ul className="text-left text-sm text-gray-400 space-y-2">
                    <li className="flex items-start gap-2">
                      <span className="text-blue-400">•</span>
                      <span>Send bulk messages to filtered leads</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-400">•</span>
                      <span>Update pipeline status automatically</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-400">•</span>
                      <span>Create tasks and follow-ups</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-400">•</span>
                      <span>Analyze your sales performance</span>
                    </li>
                  </ul>
                  <div className="pt-3 border-t border-blue-500/20">
                    <p className="text-xs text-gray-500">
                      💡 <strong>Voice Commands:</strong> Click the microphone
                      button to speak
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      ⌨️ <strong>Keyboard:</strong> Press{" "}
                      <kbd className="px-1.5 py-0.5 bg-[#1a1a1a] border border-[#333] rounded text-xs">
                        Cmd+K
                      </kbd>{" "}
                      to toggle
                    </p>
                  </div>
                </div>
              </div>
            )}
            {messages.map((msg, i) => (
              <div
                key={i}
                className={cn(
                  "flex",
                  msg.role === "user" ? "justify-end" : "justify-start"
                )}
              >
                <div
                  className={cn(
                    "max-w-[80%] px-3 py-2 rounded-lg text-sm",
                    msg.role === "user"
                      ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white"
                      : "bg-gradient-to-br from-blue-500/10 to-purple-500/10 backdrop-blur-sm border border-blue-500/20 text-gray-200"
                  )}
                >
                  {msg.content}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 backdrop-blur-sm border border-blue-500/20 px-4 py-2 rounded-lg flex items-center gap-1">
                  <div
                    className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"
                    style={{ animationDelay: "0ms" }}
                  ></div>
                  <div
                    className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"
                    style={{ animationDelay: "150ms" }}
                  ></div>
                  <div
                    className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"
                    style={{ animationDelay: "300ms" }}
                  ></div>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="border-t border-[#333] p-4 bg-[#0d0d0d]">
            <div className="relative flex items-center gap-2">
              {/* Voice Command Button */}
              <button
                onClick={toggleVoiceRecognition}
                className={cn(
                  "p-2 rounded-lg transition-all flex-shrink-0",
                  isListening
                    ? "bg-red-500 text-white hover:bg-red-400 animate-pulse"
                    : "bg-blue-500/20 text-blue-400 hover:bg-blue-500/30 border border-blue-500/30"
                )}
                title={
                  isListening
                    ? "Stop listening"
                    : "Start voice command (Click to speak)"
                }
              >
                {isListening ? <MicOff size={18} /> : <Mic size={18} />}
              </button>

              <div className="flex-1 relative">
                <input
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSend()}
                  placeholder={
                    isListening ? "Listening..." : "Ask Sebas anything..."
                  }
                  className="w-full bg-[#1a1a1a] border border-[#333] rounded-lg pl-4 pr-12 py-3 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-1 focus:ring-blue-500/50"
                />
                <button
                  onClick={handleSend}
                  disabled={!inputValue.trim()}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-400 hover:to-purple-400 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                  <Send size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
