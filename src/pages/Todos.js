import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addTodo, updateTodo, deleteTodo } from "../features/todoSlice";

export default function Todos() {
  const [text, setText] = useState("");
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");
  const todos = useSelector((state) => state.todos.items);
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (text) {
      dispatch(addTodo(text));
      setText("");
    }
  };

  const handleUpdate = (id) => {
    if (editText) {
      dispatch(updateTodo({ id, text: editText }));
      setEditId(null);
      setEditText("");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>CRUD Records</h2>
      <input
        type="text"
        value={text}
        placeholder="Enter record"
        onChange={(e) => setText(e.target.value)}
        style={{ padding: 5 }}
      />
      <button onClick={handleAdd} style={{ marginLeft: 10 }}>
        Add
      </button>

      <h3 style={{ marginTop: 20 }}>Total Records: {todos.length}</h3>
      <ul style={{ marginTop: 10 }}>
        {todos.map((todo) => (
          <li key={todo.id} style={{ marginBottom: 5 }}>
            {editId === todo.id ? (
              <>
                <input
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                />
                <button onClick={() => handleUpdate(todo.id)}>Save</button>
                <button onClick={() => setEditId(null)}>Cancel</button>
              </>
            ) : (
              <>
                {todo.text}{" "}
                <button
                  onClick={() => {
                    setEditId(todo.id);
                    setEditText(todo.text);
                  }}
                >
                  Edit
                </button>{" "}
                <button onClick={() => dispatch(deleteTodo(todo.id))}>
                  Delete
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
