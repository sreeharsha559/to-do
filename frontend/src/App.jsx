import { useEffect, useState } from "react";
import { fetchTodos, addTodo, updateTodo, deleteTodo } from "./api";
import toast from "react-hot-toast";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");
  const [filter, setFilter] = useState("all");
  const [dark, setDark] = useState(false);
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");
  const [loading, setLoading] = useState(false);

  const loadTodos = async () => {
  setLoading(true);
  const data = await fetchTodos();
  setTodos(data);
  setLoading(false);
};

  useEffect(() => {
    loadTodos();
  }, []);

  // const loadTodos = async () => {
  //   const data = await fetchTodos();
  //   setTodos(data);
  // };

  const handleAdd = async () => {
    console.log("CLICKED");
    console.log("TEXT:", text);
    toast.success("Task added ✅");
    if (!text.trim()) {
      alert("Enter task");
      return;
    }

    try {
      await addTodo(text);
      console.log("API CALLED");
      setText("");
      loadTodos();
    } catch (err) {
      console.error("ERROR:", err);
    }
  };

  const toggleComplete = async (todo) => {
    await updateTodo(todo._id, { completed: !todo.completed });
    loadTodos();
  };

  const handleDelete = async (id) => {
    toast.error("Task deleted ❌");
    await deleteTodo(id);
    loadTodos();
  };

  const startEdit = (todo) => {
    setEditId(todo._id);
    setEditText(todo.title);
  };

  const saveEdit = async (id) => {
    await updateTodo(id, { title: editText });
    setEditId(null);
    setEditText("");
    loadTodos();
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === "completed") return todo.completed;
    if (filter === "pending") return !todo.completed;
    return true;
  });

  return (
    <div
      className={`min-h-screen flex items-center justify-center p-4 transition duration-300 ${
        dark
          ? "bg-gray-900 text-white"
          : "bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500"
      }`}
    >
      <div className="w-full max-w-md backdrop-blur-lg bg-white/20 dark:bg-gray-800 shadow-2xl rounded-2xl p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-5">
          <h1 className="text-2xl font-bold">🎯 TASK MANAGER APP</h1>
          <button
            onClick={() => setDark(!dark)}
            className="px-3 py-1 rounded bg-black/20 hover:bg-black/40 text-sm"
          >
            {dark ? "☀️ Light" : "🌙 Dark"}
          </button>
        </div>
      {filteredTodos.length === 0 && (
  <p className="text-center text-black-400">
    No tasks yet 🚀
  </p>
)}
        {/* Input */}
        <div className="flex gap-2 mb-4">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Add task..."
            className="flex-1 p-2 rounded bg-azure/80 text-black focus:outline-none"
          />
          <button
            onClick={handleAdd}
            className="bg-indigo-600 text-white px-4 rounded"
          >
            Add
          </button>
        </div>

        {/* Filters */}
        <div className="flex justify-between mb-4">
          {["all", "completed", "pending"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1 rounded-full text-sm ${
                filter === f ? "bg-white text-indigo-600" : "bg-white/30"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Todos */}
        <ul className="space-y-3 max-h-80 overflow-y-auto">
          {filteredTodos.map((todo) => (
            <li
              key={todo._id}
              className="flex justify-between items-center p-3 rounded bg-white/80 dark:bg-gray-700 transition hover:scale-[1.02]"
            >
              <div className="flex items-center gap-2 w-full">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleComplete(todo)}
                />

                {editId === todo._id ? (
                  <input
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    className="flex-1 p-1 rounded text-black"
                  />
                ) : (
                  <span
                    onDoubleClick={() => startEdit(todo)}
                    className={`flex-1 cursor-pointer ${
                      todo.completed ? "line-through text-gray-400" : ""
                    }`}
                  >
                    {todo.title}
                  </span>
                )}
              </div>

              <div className="flex gap-2">
                {editId === todo._id ? (
                  <button
                    onClick={() => saveEdit(todo._id)}
                    className="text-green-500"
                  >
                    ✔
                  </button>
                ) : (
                  <button
                    onClick={() => startEdit(todo)}
                    className="text-blue-500"
                  >
                    ✏️
                  </button>
                )}

                <button
                  onClick={() => handleDelete(todo._id)}
                  className="text-red-500"
                >
                  ❌
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
