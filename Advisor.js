import React, { useState, useEffect, useRef } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { MessageCircle, Send, Loader2, Plus, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import MessageBubble from "../components/advisor/MessageBubble";

export default function Advisor() {
    const [conversations, setConversations] = useState([]);
    const [activeConversation, setActiveConversation] = useState(null);
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const messagesEndRef = useRef(null);

    const createConversationMutation = useMutation({
        mutationFn: async () => {
            const conv = await base44.agents.createConversation({
                agent_name: "ocean_advisor",
                metadata: {
                    name: "Ocean Conservation Chat",
                    description: "Chat with AI about ocean conservation"
                }
            });
            return conv;
        },
        onSuccess: (conv) => {
            setConversations(prev => [conv, ...prev]);
            setActiveConversation(conv);
            setMessages([]);
        }
    });

    const sendMessageMutation = useMutation({
        mutationFn: async (message) => {
            await base44.agents.addMessage(activeConversation, {
                role: "user",
                content: message
            });
        }
    });

    useEffect(() => {
        const loadConversations = async () => {
            try {
                const convs = await base44.agents.listConversations({
                    agent_name: "ocean_advisor"
                });
                setConversations(convs);
                if (convs.length > 0) {
                    setActiveConversation(convs[0]);
                    setMessages(convs[0].messages || []);
                }
            } catch (err) {
                console.error("Error loading conversations:", err);
            }
        };
        loadConversations();
    }, []);

    useEffect(() => {
        if (!activeConversation) return;

        const unsubscribe = base44.agents.subscribeToConversation(
            activeConversation.id,
            (data) => {
                setMessages(data.messages || []);
            }
        );

        return () => unsubscribe();
    }, [activeConversation?.id]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const handleSend = () => {
        if (!input.trim() || !activeConversation) return;
        sendMessageMutation.mutate(input);
        setInput("");
    };

    const handleNewChat = () => {
        createConversationMutation.mutate();
    };

    return (
        <div className="h-[calc(100vh-2rem)] p-4 md:p-8">
            <div className="max-w-6xl mx-auto h-full flex flex-col">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-6"
                >
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center">
                                <MessageCircle className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h1 className="text-3xl font-bold text-gray-900">AI Ocean Advisor</h1>
                                <p className="text-gray-600">Ask questions about ocean conservation</p>
                            </div>
                        </div>
                        <Button
                            onClick={handleNewChat}
                            disabled={createConversationMutation.isPending}
                            className="bg-gradient-to-r from-blue-500 to-cyan-500"
                        >
                            <Plus className="w-4 h-4 mr-2" />
                            New Chat
                        </Button>
                    </div>
                </motion.div>

                <div className="flex-1 grid md:grid-cols-4 gap-4 min-h-0">
                    {/* Conversations List */}
                    <Card className="border-none shadow-lg md:col-span-1 overflow-hidden flex flex-col">
                        <CardHeader className="bg-gradient-to-r from-blue-50 to-cyan-50 border-b py-4">
                            <CardTitle className="text-sm">Conversations</CardTitle>
                        </CardHeader>
                        <CardContent className="p-2 flex-1 overflow-y-auto">
                            <div className="space-y-2">
                                {conversations.map(conv => (
                                    <button
                                        key={conv.id}
                                        onClick={() => {
                                            setActiveConversation(conv);
                                            setMessages(conv.messages || []);
                                        }}
                                        className={`w-full text-left p-3 rounded-lg transition-all ${activeConversation?.id === conv.id
                                            ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-md'
                                            : 'bg-gray-50 hover:bg-gray-100'
                                            }`}
                                    >
                                        <p className="text-sm font-medium truncate">
                                            {conv.metadata?.name || 'Ocean Chat'}
                                        </p>
                                        <p className={`text-xs truncate ${activeConversation?.id === conv.id ? 'text-blue-100' : 'text-gray-500'
                                            }`}>
                                            {conv.messages?.length || 0} messages
                                        </p>
                                    </button>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Chat Area */}
                    <Card className="border-none shadow-lg md:col-span-3 overflow-hidden flex flex-col">
                        <CardHeader className="bg-gradient-to-r from-blue-50 to-cyan-50 border-b py-4">
                            <CardTitle className="text-sm flex items-center gap-2">
                                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                                Ocean Conservation AI
                            </CardTitle>
                        </CardHeader>

                        {!activeConversation ? (
                            <CardContent className="flex-1 flex items-center justify-center">
                                <div className="text-center">
                                    <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <MessageCircle className="w-10 h-10 text-blue-500" />
                                    </div>
                                    <p className="text-gray-600 font-medium mb-2">Start a conversation</p>
                                    <p className="text-sm text-gray-500 mb-4">Ask me anything about ocean conservation!</p>
                                    <Button onClick={handleNewChat} className="bg-gradient-to-r from-blue-500 to-cyan-500">
                                        <Plus className="w-4 h-4 mr-2" />
                                        New Chat
                                    </Button>
                                </div>
                            </CardContent>
                        ) : (
                            <>
                                <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
                                    <AnimatePresence>
                                        {messages.map((message, index) => (
                                            <MessageBubble key={index} message={message} />
                                        ))}
                                    </AnimatePresence>
                                    <div ref={messagesEndRef} />
                                </CardContent>

                                <div className="p-4 border-t bg-gray-50">
                                    <div className="flex gap-2">
                                        <Input
                                            value={input}
                                            onChange={(e) => setInput(e.target.value)}
                                            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                                            placeholder="Ask about ocean conservation..."
                                            className="flex-1"
                                            disabled={sendMessageMutation.isPending}
                                        />
                                        <Button
                                            onClick={handleSend}
                                            disabled={!input.trim() || sendMessageMutation.isPending}
                                            className="bg-gradient-to-r from-blue-500 to-cyan-500"
                                        >
                                            {sendMessageMutation.isPending ? (
                                                <Loader2 className="w-4 h-4 animate-spin" />
                                            ) : (
                                                <Send className="w-4 h-4" />
                                            )}
                                        </Button>
                                    </div>
                                </div>
                            </>
                        )}
                    </Card>
                </div>
            </div>
        </div>
    );
}