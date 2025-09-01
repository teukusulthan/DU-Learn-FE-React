import TodoItem from "./TodoItem";

interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

export default function TodoList({
  items,
  onToggle,
}: {
  items: Todo[];
  onToggle: (id: number) => void;
}) {
  return (
    <ul className="mt-3 space-y-2">
      {items.map((item) => (
        <TodoItem
          key={item.id}
          item={item}
          onToggle={() => onToggle(item.id)}
        />
      ))}
    </ul>
  );
}
