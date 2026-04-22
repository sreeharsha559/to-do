// Handles API calls

const API_URL = import.meta.env.VITE_API_URL;

export const fetchTodos = async () => {
  const res = await fetch(API_URL);
  return res.json();
};

export const addTodo = async (title) => {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  });
  return res.json();
};

export const updateTodo = async (id, data) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const deleteTodo = async (id) => {
  await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });
};