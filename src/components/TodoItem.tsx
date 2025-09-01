interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

export default function TodoItem({
  item,
  onToggle,
}: {
  item: Todo;
  onToggle: () => void;
}) {
  return (
    <li>
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center gap-2 rounded-xl border border-gray-200 px-3 py-2 text-left transition hover:bg-gray-50 hover:outline-none hover:ring-2 hover:ring-blue-500"
      >
        <input
          type="checkbox"
          readOnly
          checked={item.completed}
          className="size-4 accent-blue-600"
        />
        <span
          className={
            item.completed ? "line-through text-gray-400" : "text-gray-800"
          }
        >
          {item.title}
        </span>
      </button>
    </li>
  );
}
