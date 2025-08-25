import { useState } from "react";
import "./styles.css";
import ListSection from "./components/ListSection";
import TodoInputSection from "./components/TodoInputSection";

export default function App() {
  const [todoItem, setTodoItem] = useState("");

  const [items, setItems] = useState([]);

  function handleSubmit(e) {
    e.preventDefault();
    if (todoItem.trim() === "") {
      return;
    }
    setItems([...items, todoItem]);
    setTodoItem(""); // Clear input after adding
  }

  function handleDelete(index) {
    setItems(items.filter((_, i) => i !== index));
  }

  return (
    <>
      <title>Todo App</title>
      <TodoInputSection
        todoItem={todoItem}
        onTextChange={setTodoItem}
        handleSubmit={handleSubmit}
      />
      <ListSection todoItem={todoItem} items={items} onDelete={handleDelete} />
    </>
  );
}
