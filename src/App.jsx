import React, { useState } from "react";
import { v4 as uuidv4 } from "uuid";

const App = () => {
  const [todos, setTodos] = useState([]);
  const [activity, setActivity] = useState("");
  const [Updating, setUpdating] = useState(false);
  const [editingId, setEditingId] = useState(null); // New state to track the ID of the todo being edited

  function addActivity() {
    if (activity.trim() === "") {
      alert("Please do add todo");
      return;
    }

    if (Updating) {
      // Update existing todo
      setTodos((todos) =>
        todos.map((todo) =>
          todo.id === editingId ? { ...todo, text: activity } : todo
        )
      );
      setActivity(""); // Clear input
      setUpdating(false); // Reset updating state
      setEditingId(null); // Clear editing ID
    } else {
      setTodos((todos) => {
        const updatedlist = [
          ...todos,
          { id: uuidv4(), text: activity, isEditing: false },
        ];
        setActivity("");
        return updatedlist;
      });
    }
  }

  function removeTodo(id) {
    console.log(`delete button have been clicke and the id of button is ${id}`);

    const updatedList = todos.filter((todo) => todo.id !== id);
    setTodos(updatedList);
  }

  function editingTodo(id) {
    const updatingTodo = todos.find((todo) => todo.id === id);
    setActivity(updatingTodo.text);
    setUpdating(true);
    setEditingId(id);
  }

  return (
    <>
      <div className="min-h-screen bg-linear-to-br from-gray-100 to-gray-200 flex flex-col items-center justify-center py-10 px-4">
        <div className="w-full max-w-md sm:max-w-lg md:max-w-xl bg-white shadow-2xl rounded-2xl p-6 sm:p-8">
          {/* Header */}
          <h1 className="text-3xl sm:text-4xl font-bold text-center text-gray-800 mb-6">
            My Todo List
          </h1>

          {/* Input Area */}
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <input
              value={activity}
              onChange={(e) => setActivity(e.target.value)}
              type="text"
              placeholder="Add a new todo..."
              className="flex-1 border border-gray-300 rounded-xl px-4 py-2 text-base outline-none focus:ring-2 focus:ring-blue-400 transition"
            />
            <button
              className="bg-blue-500 text-white px-4 py-2 rounded-xl hover:bg-blue-600 transition"
              onClick={addActivity}
            >
              {Updating ? "Update" : "Add"}
            </button>
          </div>

          {/* Todo List */}
          <ul className="space-y-3">
            {todos.map((todo) => {
              return (
                <li
                  key={todo.id}
                  className="flex flex-col sm:flex-row sm:justify-between sm:items-center bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 shadow-sm hover:shadow-md transition"
                >
                  <span className="text-gray-800 text-base sm:text-lg mb-2 sm:mb-0">
                    {todo.text}
                  </span>
                  <div className="flex gap-2 justify-end">
                    <button
                      className="text-sm sm:text-base bg-yellow-400 text-white px-3 py-1 rounded-lg hover:bg-yellow-500 transition"
                      onClick={() => editingTodo(todo.id)}
                    >
                      Edit
                    </button>
                    <button
                      className="text-sm sm:text-base bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 transition"
                      onClick={() => removeTodo(todo.id)}
                    >
                      Delete
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </>
  );
};

export default App;
