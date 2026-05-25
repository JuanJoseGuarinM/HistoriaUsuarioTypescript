"use client";
import { useState } from "react";
import "../styles/App.css";
import { Card } from "../components/Card";

interface TodoListProps {
  id: string;
  title: string;
  date: string;
  state: "pending" | "inProgress" | "done";
}

function App() {
  const [Valor, setValor] = useState("");
  const [todoList, setTodoList] = useState<TodoListProps[]>([]);

  const addTask = () => {
    const trimmedValue = Valor.trim();

    if (!trimmedValue) {
      return;
    }

    const exists = todoList.some(
      (task) => task.title.toLowerCase() === trimmedValue.toLowerCase()
    );

    if (exists) {
      return;
    }

    const task: TodoListProps = {
      id: crypto.randomUUID(),
      title: trimmedValue,
      date: new Date().toISOString(),
      state: "pending"
    };
    
    setTodoList([...todoList, task]);
    setValor("");
  };

  const startTask = (id: string) => {
    setTodoList(
      todoList.map((task) =>
        task.id === id ? { ...task, state: "inProgress" } : task
      )
    );
  };

  const completeTask = (id: string) => {
    setTodoList(
      todoList.map((task) =>
        task.id === id ? { ...task, state: "done" } : task
      )
    );
  };

  const deleteTask = (id: string) => {
    setTodoList(todoList.filter((task) => task.id !== id));
  };

  return (
    <div className="app-container">
      <h1 className="app-title">Todo List</h1>

      <div className="input-group">
        <input
          className="task-input"
          placeholder="Escribe una nueva tarea..."
          onChange={(e) => {
            setValor(e.target.value);
          }}
          value={Valor}
        />
        <button className="btn btn-primary" onClick={addTask}>Agregar Tarea</button>
      </div>

      <div className="tasks-grid">
        {todoList.map((task) => {
          return (
            <Card
              key={task.id}
              description={task.title}
              state={task.state}
              id={task.id}
              handleStart={startTask}
              handleComplete={completeTask}
              handleDelete={deleteTask}
            />
          );
        })}
      </div>
    </div>
  );
}

export default App;