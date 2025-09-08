import React, { useState } from "react";
import { useTodo } from "../hooks/useTodo";

const TodoForm = () => {
  const [text, setText] = useState("");
  const { createTodo, loading } = useTodo();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    createTodo(text);
    setText("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto mt-8 flex w-full max-w-2xl gap-3"
    >
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add new task..."
        disabled={loading}
        className="flex-1 rounded-lg border border-zinc-700 bg-zinc-900/70 px-4 py-2 text-sm text-zinc-100 placeholder-zinc-400 outline-none focus:border-zinc-600 focus:ring-2 focus:ring-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
      />
      <button
        type="submit"
        disabled={loading}
        className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? "Adding..." : "Add"}
      </button>
    </form>
  );
};

export default TodoForm;
