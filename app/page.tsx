"use client";

import { useState, useEffect } from "react";
import { tokenizeText, Token } from "@/lib/tokenizer";
import TokenDisplay from "@/components/TokenDisplay";
import TokenStats from "@/components/TokenStats";
import ModelComparison from "@/components/ModelComparison";

export default function Home() {

  const [text, setText] = useState("");
  const [tokens, setTokens] = useState<Token[]>([]);

  useEffect(() => {
    const t = tokenizeText(text);
    setTokens(t);

    const url = new URL(window.location.href);
    url.searchParams.set("prompt", text);
    window.history.replaceState({}, "", url);

  }, [text]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const prompt = params.get("prompt");

    if (prompt) setText(prompt);
  }, []);

  return (
    <div className="min-h-screen p-10 flex flex-col items-center">

      <div className="max-w-4xl w-full">

        <h1 className="text-4xl font-bold mb-6">
          LLM Tokenization Explorer
        </h1>

        <textarea
          className="w-full border p-3 rounded"
          rows={5}
          placeholder="Type text to tokenize..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <div className="mt-4 text-lg font-medium">
          Tokens: {tokens.length}
        </div>

        <TokenDisplay tokens={tokens} />

        <TokenStats tokens={tokens} />

        <ModelComparison tokenCount={tokens.length} />

      </div>

    </div>
  );
}