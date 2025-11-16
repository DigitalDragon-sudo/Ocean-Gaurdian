import React from 'react';
import ReactMarkdown from 'react-markdown';
import { cn } from "@/lib/utils";

export default function MessageBubble({ message }) {
    const isUser = message.role === 'user';

    return (
        <div className={cn("flex gap-3 animate-in fade-in-50", isUser ? "justify-end" : "justify-start")}>
            {!isUser && (
                <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold flex-shrink-0 mt-1">
                    🌊
                </div>
            )}
            <div className={cn("max-w-[85%]", isUser && "flex flex-col items-end")}>
                {message.content && (
                    <div className={cn(
                        "rounded-2xl px-4 py-3 shadow-sm",
                        isUser
                            ? "bg-gradient-to-r from-blue-500 to-cyan-500 text-white"
                            : "bg-white border border-gray-200"
                    )}>
                        {isUser ? (
                            <p className="text-sm leading-relaxed">{message.content}</p>
                        ) : (
                            <ReactMarkdown
                                className="text-sm prose prose-sm max-w-none [&>*:first-child]:mt-0 [&>*:last-child]:mb-0"
                                components={{
                                    p: ({ children }) => <p className="mb-2 last:mb-0 leading-relaxed text-gray-700">{children}</p>,
                                    ul: ({ children }) => <ul className="ml-4 list-disc my-2 space-y-1">{children}</ul>,
                                    ol: ({ children }) => <ol className="ml-4 list-decimal my-2 space-y-1">{children}</ol>,
                                    li: ({ children }) => <li className="text-gray-700">{children}</li>,
                                    strong: ({ children }) => <strong className="font-semibold text-gray-900">{children}</strong>,
                                    em: ({ children }) => <em className="italic text-gray-600">{children}</em>,
                                    code: ({ inline, children }) =>
                                        inline ? (
                                            <code className="px-1.5 py-0.5 rounded bg-gray-100 text-gray-800 text-xs font-mono">
                                                {children}
                                            </code>
                                        ) : (
                                            <code className="block bg-gray-900 text-gray-100 p-3 rounded-lg my-2 overflow-x-auto text-xs font-mono">
                                                {children}
                                            </code>
                                        ),
                                }}
                            >
                                {message.content}
                            </ReactMarkdown>
                        )}
                    </div>
                )}
            </div>
            {isUser && (
                <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-gray-600 to-gray-700 flex items-center justify-center text-white font-bold flex-shrink-0 mt-1">
                    👤
                </div>
            )}
        </div>
    );
}