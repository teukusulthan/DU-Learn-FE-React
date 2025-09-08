import { useTodo } from "../hooks/useTodo";
import TodoItem from "./TodoItem";

const TodoList = () => {
  const { todos, loading } = useTodo();

  if (!todos.length && !loading) {
    return (
      <p className="mt-10 text-center text-sm text-zinc-400">
        Nothing to do yet
      </p>
    );
  }

  return (
    <div className="mx-auto mt-8 w-full max-w-2xl">
      {loading && (
        <div className="flex justify-center py-6">
          <svg
            className="h-6 w-6 animate-spin text-zinc-400"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 100 16v-4l-3 3 3 3v-4a8 8 0 01-8-8z"
            />
          </svg>
        </div>
      )}

      <div className="space-y-4">
        {todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </div>
    </div>
  );
};

export default TodoList;
