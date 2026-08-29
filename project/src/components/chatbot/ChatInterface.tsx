
"use client";

import { useState, useRef, useEffect } from "react";
import type { ChatMessage } from "@/lib/types";
import { studentChatbot, type StudentChatbotInput, type StudentChatbotOutput } from "@/ai/flows/student-chatbot";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Send, Bot as BotIcon, User as UserIcon, Loader2, Sparkles } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

export function ChatInterface() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [searchHistory, setSearchHistory] = useState<string[]>([]); // Simple search history
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Scroll to bottom when new messages are added
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({ top: scrollAreaRef.current.scrollHeight, behavior: 'smooth' });
    }
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      sender: "user",
      text: inputValue,
      timestamp: Date.now(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsLoading(true);

    // Update search history (simple implementation)
    setSearchHistory(prev => [...prev.slice(-5), inputValue.trim()]); // Keep last 5 searches

    try {
      const chatbotInput: StudentChatbotInput = {
        question: userMessage.text,
        searchHistory: searchHistory,
      };
      const result: StudentChatbotOutput = await studentChatbot(chatbotInput);
      
      const botMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: "bot",
        text: result.answer,
        recommendedNotes: result.recommendedNotes,
        studyTip: result.studyTip,
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error("Chatbot error:", error);
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: "bot",
        text: "Sorry, I encountered an error. Please try again.",
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-xl flex flex-col h-[70vh]">
      <CardHeader>
        <CardTitle className="flex items-center">
          <BotIcon className="mr-2 h-6 w-6 text-primary" /> Student Study Bot
        </CardTitle>
        <CardDescription>Ask academic questions, get note recommendations, and study tips.</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow overflow-hidden">
        <ScrollArea className="h-full pr-4" ref={scrollAreaRef}>
          <div className="space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex items-end gap-2 ${
                  msg.sender === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {msg.sender === "bot" && (
                  <Avatar className="h-8 w-8">
                    <AvatarFallback><BotIcon size={18}/></AvatarFallback>
                  </Avatar>
                )}
                <div
                  className={`max-w-[70%] rounded-lg p-3 text-sm shadow ${
                    msg.sender === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted"
                  }`}
                >
                  <p>{msg.text}</p>
                  {msg.sender === "bot" && msg.recommendedNotes && msg.recommendedNotes.length > 0 && (
                    <div className="mt-2 pt-2 border-t border-muted-foreground/20">
                      <p className="font-semibold text-xs mb-1">Recommended Notes:</p>
                      <div className="flex flex-wrap gap-1">
                        {msg.recommendedNotes.map((note, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            <Link href={`/?keywords=${encodeURIComponent(note)}`}>{note}</Link>
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                  {msg.sender === "bot" && msg.studyTip && (
                     <div className="mt-2 pt-2 border-t border-muted-foreground/20">
                      <p className="font-semibold text-xs mb-1 flex items-center"><Sparkles size={12} className="mr-1 text-yellow-500" /> Study Tip:</p>
                      <p className="text-xs italic">{msg.studyTip}</p>
                    </div>
                  )}
                </div>
                {msg.sender === "user" && (
                  <Avatar className="h-8 w-8">
                     <AvatarImage src="https://placehold.co/40x40.png" alt="User" data-ai-hint="person avatar" />
                    <AvatarFallback><UserIcon size={18}/></AvatarFallback>
                  </Avatar>
                )}
              </div>
            ))}
            {isLoading && (
              <div className="flex items-end gap-2 justify-start">
                <Avatar className="h-8 w-8">
                  <AvatarFallback><BotIcon size={18}/></AvatarFallback>
                </Avatar>
                <div className="max-w-[70%] rounded-lg p-3 text-sm shadow bg-muted">
                  <Loader2 className="h-5 w-5 animate-spin" />
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
      </CardContent>
      <CardFooter className="border-t pt-4">
        <form onSubmit={handleSubmit} className="flex w-full items-center space-x-2">
          <Input
            type="text"
            placeholder="Type your question..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            disabled={isLoading}
            className="flex-1"
          />
          <Button type="submit" disabled={isLoading || !inputValue.trim()} size="icon">
            <Send className="h-4 w-4" />
            <span className="sr-only">Send</span>
          </Button>
        </form>
      </CardFooter>
    </Card>
  );
}
