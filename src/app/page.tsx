"use client";
import { useState, useEffect } from "react";
import "../styles/App.css";
import { Card } from "../components/Card";
import { getTodoList, createTodo, updateTodo, deleteTodo } from "../services/todolist";

interface TodoListProps {
  _id: string;
  title: string;
  startDate?: string | null;
  endDate?: string | null;
  state: "pending" | "inProgress" | "done";
  commentCount?: number;
}

function App() {
  const [Valor, setValor] = useState("");
  const [todoList, setTodoList] = useState<TodoListProps[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchTodos = async () => {
    try {
      const res = await getTodoList();
      if (res && res.data) {
        setTodoList(res.data);
      }
    } catch (err) {
      console.error("Failed to load todos:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const addTask = async () => {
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

    try {
      const res = await createTodo({
        title: trimmedValue,
        state: "pending",
      });
      if (res && res.data) {
        setValor("");
        fetchTodos();
      }
    } catch (err) {
      console.error("Failed to add task:", err);
    }
  };

  const startTask = async (id: string) => {
    try {
      const res = await updateTodo(id, { state: "inProgress", startDate: new Date() });
      if (res && res.data) {
        fetchTodos();
      }
    } catch (err) {
      console.error("Failed to start task:", err);
    }
  };

  const completeTask = async (id: string) => {
    try {
      const res = await updateTodo(id, { state: "done", endDate: new Date() });
      if (res && res.data) {
        fetchTodos();
      }
    } catch (err) {
      console.error("Failed to complete task:", err);
    }
  };

  const deleteTask = async (id: string) => {
    try {
      const res = await deleteTodo(id);
      if (res) {
        fetchTodos();
      }
    } catch (err) {
      console.error("Failed to delete task:", err);
    }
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

      {loading ? (
        <div className="loading-container">
          <p>Cargando tareas...</p>
        </div>
      ) : (
        <div className="tasks-grid">
          {todoList.length === 0 ? (
            <p className="no-tasks-message">No hay tareas creadas. ¡Comienza agregando una!</p>
          ) : (
            todoList.map((task) => {
              return (
                <Card
                  key={task._id}
                  description={task.title}
                  state={task.state}
                  id={task._id}
                  commentCount={task.commentCount}
                  handleStart={startTask}
                  handleComplete={completeTask}
                  handleDelete={deleteTask}
                />
              );
            })
          )}
        </div>
      )}
    </div>
  );
}

export default App;