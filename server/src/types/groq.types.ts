// types/groq.types.ts

// Provides shared message, tool, and response types from the Groq SDK.

import type Groq from "groq-sdk";

export type ChatMessage = Groq.Chat.ChatCompletionMessageParam;

export type ChatMessages = ChatMessage[];

export type ChatFunctionTool = Groq.Chat.ChatCompletionTool;

export type ChatResult = Groq.Chat.ChatCompletion;

export type ChatToolCall = Groq.Chat.ChatCompletionMessageToolCall;
