import { useState } from "react";
import TodoList from "./components/Todolist";

interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, title: "Learn React Basics", completed: false },
    { id: 2, title: "Create functional components", completed: false },
    { id: 3, title: "Implement props + state", completed: false },
    { id: 4, title: "Implement Tailwind on React", completed: false },
    { id: 5, title: "Implement props + state", completed: false },
  ]);

  const toggleCompleted = (id: number) =>
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );

  const done = todos.filter((t) => t.completed).length;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-lg p-6 font-sans bg-white rounded-xl shadow">
        <h1 className="text-2xl font-semibold mb-1">To-Do List</h1>
        <p className="text-sm text-gray-500">
          Click an item to toggle completed/not completed.
        </p>

        <TodoList items={todos} onToggle={toggleCompleted} />

        <div className="mt-3 text-sm text-gray-500">
          Done: {done} / {todos.length}
        </div>
      </div>
    </div>
  );
}
