import { useState } from "react";
import { Todo } from "../types/todo";
import { useTodo } from "../hooks/useTodo";

const TodoItem = ({ todo }: { todo: Todo }) => {
  const { updateTodo, deleteTodo, toggleComplete, loading } = useTodo();
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(todo.text);

  const handleUpdate = () => {
    updateTodo(todo.id, text);
    setIsEditing(false);
  };

  return (
    <div className="mx-auto mt-4 w-full max-w-2xl">
      <div className="group flex items-center gap-4 rounded-xl border border-zinc-800 bg-zinc-900/60 px-4 py-3 shadow-sm transition hover:border-zinc-700 hover:shadow-md">
        <input
          aria-label={
            todo.completed ? "Mark as incomplete" : "Mark as complete"
          }
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleComplete(todo.id)}
          className="h-4 w-4 rounded-sm accent-blue-500"
        />

        <div className="flex-1">
          {isEditing ? (
            <div className="flex items-center gap-3">
              <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800/70 px-3 py-2 text-sm text-zinc-100 placeholder-zinc-400 outline-none ring-0 transition focus:border-zinc-600 focus:ring-2 focus:ring-blue-500"
                placeholder="Edit todo…"
                autoFocus
              />
              <button
                onClick={handleUpdate}
                disabled={loading || !text.trim()}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading && (
                  <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24">
                    <circle
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="none"
                      opacity="0.25"
                    />
                    <path
                      d="M4 12a8 8 0 0 1 8-8"
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="none"
                    />
                  </svg>
                )}
                Save
              </button>
              <button
                onClick={() => {
                  setIsEditing(false);
                  setText(todo.text);
                }}
                disabled={loading}
                className="rounded-lg border border-zinc-700 px-3 py-2 text-sm font-medium text-zinc-200 transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Cancel
              </button>
            </div>
          ) : (
            <div className="flex items-center justify-between gap-3">
              <span
                className={`block truncate text-sm ${
                  todo.completed
                    ? "text-zinc-400 line-through"
                    : "text-zinc-100"
                }`}
                title={todo.text}
              >
                {todo.text}
              </span>

              <div className="flex items-center gap-2 opacity-90 transition group-hover:opacity-100">
                <button
                  onClick={() => setIsEditing(true)}
                  disabled={loading}
                  className="rounded-lg border border-zinc-700 px-3 py-1.5 text-sm text-zinc-200 transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteTodo(todo.id)}
                  disabled={loading}
                  className="rounded-lg bg-red-600 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-red-500 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Delete
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TodoItem;
