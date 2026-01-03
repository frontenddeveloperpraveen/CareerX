"use client";

import { useEffect, useRef, useState } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";
import {
  Bot,
  X,
  Send,
  Download,
  Minimize2,
  Maximize2,
  Sparkles,
  MessageSquare,
  User,
  Bot as BotIcon,
  RefreshCw,
} from "lucide-react";
import { UserButton } from "@clerk/nextjs";

export default function CareerXBot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [typing, setTyping] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);

  const toggleRef = useRef(null);
  const chatBodyRef = useRef(null);
  const inputRef = useRef(null);
  const apiInitializedRef = useRef(false);

  // Initialize Gemini AI
  const initializeGenAI = () => {
    const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY || "";
    if (!apiKey) {
      console.error("Gemini API key is not set");
      return null;
    }
    return new GoogleGenerativeAI(apiKey);
  };

  const genAI = initializeGenAI();

  // Add initial welcome message when component mounts
  useEffect(() => {
    if (!isInitialized && messages.length === 0) {
      setMessages([
        {
          role: "assistant",
          text: "Hello! I'm CareerX Bot \n\nI can help you with:\n• Career guidance and planning\n• Job search strategies\n• Interview preparation\n• Skill development\n• Resume and LinkedIn tips\n• Professional growth advice\n\nWhat career questions do you have today?",
        },
      ]);
      setIsInitialized(true);
    }
  }, [isInitialized, messages.length]);

  // Draggable toggle with boundaries
  useEffect(() => {
    const el = toggleRef.current;
    if (!el) return;

    let startX = 0;
    let startY = 0;
    let initialLeft = 0;
    let initialTop = 0;

    const handleMouseDown = (e) => {
      e.preventDefault();
      startX = e.clientX;
      startY = e.clientY;
      const rect = el.getBoundingClientRect();
      initialLeft = rect.left;
      initialTop = rect.top;
      setIsDragging(true);
      el.style.cursor = "grabbing";
    };

    const handleMouseMove = (e) => {
      if (!isDragging) return;

      const dx = e.clientX - startX;
      const dy = e.clientY - startY;

      let newLeft = initialLeft + dx;
      let newTop = initialTop + dy;

      // Boundary constraints
      newLeft = Math.max(
        10,
        Math.min(window.innerWidth - el.offsetWidth - 10, newLeft)
      );
      newTop = Math.max(
        10,
        Math.min(window.innerHeight - el.offsetHeight - 10, newTop)
      );

      el.style.left = `${newLeft}px`;
      el.style.top = `${newTop}px`;
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      el.style.cursor = "grab";
    };

    el.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);

    return () => {
      el.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging]);

  // Auto-scroll to bottom
  useEffect(() => {
    if (chatBodyRef.current) {
      chatBodyRef.current.scrollTop = chatBodyRef.current.scrollHeight;
    }
  }, [messages, typing]);

  // Focus input when chat opens
  useEffect(() => {
    if (open && inputRef.current) {
      setTimeout(() => inputRef.current.focus(), 300);
    }
  }, [open]);

  const sendMessage = async () => {
    if (!input.trim() || typing || !genAI) return;

    const userMsg = { role: "user", text: input.trim(), id: Date.now() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setTyping(true);

    try {
      const model = genAI.getGenerativeModel({
        model: "gemini-flash-latest",
        systemInstruction: `You are CareerX Bot, an expert career advisor. Your role is to:
0. No Markdown Text, Dont give ** bold it and keep the answers short, no emojies
1. Provide personalized career guidance and advice
2. Help with job search strategies and interview preparation
3. Suggest skills to develop for career growth
4. Offer educational and certification recommendations
5. Give motivation and professional development tips
6. Provide as text not as markdown, Manditory only text output bold the neccessary things
7. Keep it short and sweet. 
Respond in a friendly, conversational tone. Use emojis where appropriate. Break up long responses with line breaks. Be specific and practical in your advice. Never use markdown formatting. Keep responses concise but helpful.`,
      });

      // Prepare chat history - only include past user messages and their following assistant responses
      // Start chat with just the user message for first interaction
      let history = [];

      // For subsequent messages, build history from previous pairs
      if (messages.length > 1) {
        for (let i = 0; i < messages.length - 1; i += 2) {
          const userMsg = messages[i];
          const assistantMsg = messages[i + 1];
          if (
            userMsg &&
            assistantMsg &&
            userMsg.role === "user" &&
            assistantMsg.role === "assistant"
          ) {
            history.push({
              role: "user",
              parts: [{ text: userMsg.text }],
            });
            history.push({
              role: "model",
              parts: [{ text: assistantMsg.text }],
            });
          }
        }
      }

      // Start chat with history
      const chat = model.startChat({
        history,
        generationConfig: {
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 1024,
        },
      });

      // Send message and stream response
      const result = await chat.sendMessageStream(userMsg.text);
      const botMessageId = Date.now();

      // Add initial empty bot message for streaming
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "",
          id: botMessageId,
        },
      ]);

      let accumulatedText = "";
      for await (const chunk of result.stream) {
        const chunkText = chunk.text();
        accumulatedText += chunkText;

        // Update the streaming message
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === botMessageId ? { ...msg, text: accumulatedText } : msg
          )
        );
      }

      setTyping(false);
    } catch (error) {
      console.error("Chat error:", error);

      // Fallback response if API fails
      const fallbackResponses = [
        "I apologize, but I'm experiencing some technical difficulties. Here are some general career tips while we resolve this:\n\n📝 **Update Your Resume**: Highlight quantifiable achievements\n🤝 **Network Actively**: Connect with 3 new professionals each week\n🎯 **Set Goals**: Define clear 3-month career objectives\n📚 **Learn Continuously**: Dedicate 30 minutes daily to skill development\n\nPlease try asking your question again in a moment!",

        "I'm having trouble connecting right now. In the meantime, consider these career strategies:\n\n1. **Build Your Personal Brand** - Create content in your field\n2. **Seek Mentorship** - Find experienced professionals to guide you\n3. **Track Achievements** - Keep a brag document of your wins\n4. **Practice Interviewing** - Regular practice builds confidence\n\nTry refreshing or check your internet connection!",

        "Connection issue detected! Here are quick career actions you can take today:\n\n• Optimize your LinkedIn headline with keywords\n• Research 3 companies you'd love to work for\n• Identify one skill gap to address this month\n• Schedule informational interviews\n• Review and update your online portfolio\n\nI'll be back to help with specific questions shortly!",
      ];

      const randomResponse =
        fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: randomResponse,
        },
      ]);
      setTyping(false);
    }
  };

  const exportChat = () => {
    const content = messages
      .map(
        (m) => `${m.role === "user" ? "👤 You" : "🤖 CareerX Bot"}: ${m.text}`
      )
      .join("\n\n" + "=".repeat(50) + "\n\n");

    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = `CareerX_Chat_${new Date().toISOString().split("T")[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const clearChat = () => {
    setMessages([
      {
        role: "assistant",
        text: "Hello! I'm CareerX Bot 🚀\n\nI can help you with:\n• Career guidance and planning\n• Job search strategies\n• Interview preparation\n• Skill development\n• Resume and LinkedIn tips\n• Professional growth advice\n\nWhat career questions do you have today?",
      },
    ]);
  };

  const quickQuestions = [
    "How should I prepare for a job interview?",
    "What are the best tech skills to learn in 2024?",
    "How can I improve my resume?",
    "Tips for career change at 30?",
    "How to negotiate salary?",
  ];

  const handleQuickQuestion = (question) => {
    setInput(question);
    if (open && inputRef.current) {
      inputRef.current.focus();
    }
  };

  return (
    <>
      {/* Floating Toggle Button */}
      <div
        ref={toggleRef}
        onClick={() => !isDragging && setOpen(true)}
        className={`fixed z-50 flex h-16 w-16 cursor-grab items-center justify-center rounded-full shadow-2xl transition-all duration-300 hover:scale-110 ${
          open ? "opacity-0 pointer-events-none" : "opacity-100"
        } ${isDragging ? "cursor-grabbing shadow-3xl" : "cursor-grab"}`}
        style={{
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          bottom: "24px",
          right: "24px",
        }}
      >
        <div className="relative flex justify-center items-center">
          <img
            src="https://img.freepik.com/premium-photo/counselor-digital-avatar-generative-ai_934475-9272.jpg?w=740"
            className="h-[90%] w-[90%] rounded-full border-2 border-white shadow-lg"
            alt="CareerX"
          />
        </div>
      </div>

      {/* Chat Window */}
      {open && (
        <div
          className={`fixed z-50 flex flex-col rounded-2xl shadow-2xl transition-all duration-300 ${
            isMinimized ? "h-16" : "h-[600px]"
          } w-96`}
          style={{
            bottom: "100px",
            right: "24px",
            background: "linear-gradient(180deg, #f8fafc 0%, #ffffff 100%)",
            border: "1px solid #e2e8f0",
          }}
        >
          {/* Header */}
          <div
            className="flex items-center justify-between rounded-t-2xl px-6 py-4"
            style={{
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            }}
          >
            <div className="flex items-center gap-3">
              {/* <div className="rounded-lg bg-white/20 p-2 backdrop-blur-sm"></div> */}
              <div>
                <h2 className="font-bold text-white">CareerX Bot</h2>
                <p className="text-xs text-white/80">AI Career Advisor</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={exportChat}
                className="rounded-lg bg-white/20 p-2 text-white transition-colors hover:bg-white/30"
                title="Export Chat"
              >
                <Download className="h-4 w-4" />
              </button>
              <button
                onClick={() => setIsMinimized(!isMinimized)}
                className="rounded-lg bg-white/20 p-2 text-white transition-colors hover:bg-white/30"
                title={isMinimized ? "Maximize" : "Minimize"}
              >
                {isMinimized ? (
                  <Maximize2 className="h-4 w-4" />
                ) : (
                  <Minimize2 className="h-4 w-4" />
                )}
              </button>
              <button
                onClick={() => setOpen(false)}
                className="rounded-lg bg-white/20 p-2 text-white transition-colors hover:bg-white/30"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {!isMinimized && (
            <>
              {/* Messages Container */}
              <div
                ref={chatBodyRef}
                className="flex-1 space-y-4 overflow-y-auto p-4"
              >
                {messages.map((msg, index) => (
                  <div
                    key={msg.id || index}
                    className={`flex gap-3 ${
                      msg.role === "user" ? "flex-row-reverse" : ""
                    }`}
                  >
                    <div
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                        msg.role === "user"
                          ? "bg-gradient-to-br from-blue-500 to-purple-500"
                          : "bg-gradient-to-br from-purple-500 to-pink-500"
                      }`}
                    >
                      {msg.role === "user" ? (
                        // <User className=" text-white" />
                        <span className="pointer-events-none h-4 w-4 flex justify-center items-center">
                          <UserButton />
                        </span>
                      ) : (
                        <img
                          src="https://img.freepik.com/premium-photo/counselor-digital-avatar-generative-ai_934475-9272.jpg?w=1024"
                          className=" w-full h-full rounded-full border-2 border-white shadow-lg"
                          alt="CareerX"
                        />
                      )}
                    </div>

                    <div
                      className={`max-w-[80%] mt-2 rounded-2xl px-4 py-3 ${
                        msg.role === "user"
                          ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-tr-md"
                          : "bg-gradient-to-r from-gray-50 to-white text-gray-800 rounded-bl-none border border-gray-100"
                      }`}
                    >
                      <div className="whitespace-pre-wrap text-sm leading-relaxed">
                        {msg.text}
                      </div>
                    </div>
                  </div>
                ))}

                {typing && (
                  <div className="flex gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-pink-500">
                      <img
                        src="https://img.freepik.com/premium-photo/counselor-digital-avatar-generative-ai_934475-9272.jpg?w=1024"
                        className=" w-full h-full rounded-full border-2 border-white shadow-lg"
                        alt="CareerX"
                      />
                    </div>
                    <div className="rounded-2xl rounded-bl-none bg-gradient-to-r from-gray-50 to-white px-4 py-3 border border-gray-100">
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-600">Thinking</span>
                        <div className="flex gap-1">
                          <div className="h-2 w-2 animate-pulse rounded-full bg-purple-500"></div>
                          <div
                            className="h-2 w-2 animate-pulse rounded-full bg-purple-500"
                            style={{ animationDelay: "0.2s" }}
                          ></div>
                          <div
                            className="h-2 w-2 animate-pulse rounded-full bg-purple-500"
                            style={{ animationDelay: "0.4s" }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {messages.length === 1 && !typing && (
                  <div className="mt-4 space-y-2">
                    <p className="text-xs font-medium text-gray-500">
                      QUICK QUESTIONS
                    </p>
                    <div className="grid grid-cols-1 gap-2">
                      {quickQuestions.map((question, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleQuickQuestion(question)}
                          className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-left text-sm text-gray-700 transition-all hover:border-purple-300 hover:bg-purple-50 hover:text-purple-700"
                        >
                          {question}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Input Area */}
              <div className="border-t border-gray-100 p-4">
                <div className="flex gap-2">
                  <input
                    ref={inputRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) =>
                      e.key === "Enter" && !e.shiftKey && sendMessage()
                    }
                    placeholder="Ask about careers, jobs, skills..."
                    className="flex-1 rounded-xl border border-gray-200 bg-white px-4 py-3 text-black text-sm outline-none transition-all focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
                    disabled={typing}
                  />
                  <button
                    onClick={sendMessage}
                    disabled={!input.trim() || typing}
                    className="flex items-center justify-center rounded-xl bg-blue-500 px-4 py-3 text-white transition-all hover:from-blue-600 hover:to-purple-600 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Send className="h-5 w-5" />
                  </button>
                </div>
                <div className="mt-2 flex items-center justify-between px-1">
                  <button
                    onClick={clearChat}
                    className="flex items-center gap-1 text-xs text-gray-500 hover:text-gray-700"
                  >
                    <RefreshCw className="h-3 w-3" />
                    Clear chat
                  </button>
                  <span className="text-xs text-gray-400">
                    Developed by AAWC Girls
                  </span>
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {/* Backdrop */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        />
      )}
    </>
  );
}
