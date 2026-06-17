"use client";

import { useParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { getTodoListById } from "../../../services/todolist";
import { getComments, addComment } from "../../../services/comments";
import { CommentList } from "../../../components/CommentList";
import { CommentForm } from "../../../components/CommentForm";
import "../../../styles/Detail.css";
import "../../../styles/Card.css";

interface TodoTask {
  _id: string;
  title: string;
  state: "pending" | "inProgress" | "done";
  startDate?: string | null;
  endDate?: string | null;
}

interface TaskComment {
  _id: string;
  todoId: string;
  content: string;
  createdAt: string;
}

export default function TodoDetailPage() {
  const { id } = useParams();
  const router = useRouter();

  const [task, setTask] = useState<TodoTask | null>(null);
  const [comments, setComments] = useState<TaskComment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!id || typeof id !== "string") return;

    const loadData = async () => {
      setLoading(true);
      setError(false);
      try {
        const taskRes = await getTodoListById(id);
        if (taskRes && taskRes.data) {
          setTask(taskRes.data);

          // Fetch comments
          const commentsRes = await getComments(id);
          if (commentsRes && commentsRes.data) {
            setComments(commentsRes.data);
          }
        } else {
          setError(true);
        }
      } catch (err) {
        console.error("Error loading task data:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [id]);

  const handleAddComment = async (content: string) => {
    if (!id || typeof id !== "string") return;
    try {
      const res = await addComment(id, content);
      if (res && res.data) {
        // Add new comment to local list without page reload
        setComments((prev) => [...prev, res.data]);
      }
    } catch (err) {
      console.error("Error submitting comment:", err);
    }
  };

  const formatDate = (dateString?: string | null) => {
    if (!dateString) return "No disponible";
    try {
      return new Date(dateString).toLocaleString("es-ES", {
        dateStyle: "medium",
        timeStyle: "short",
      });
    } catch {
      return dateString;
    }
  };

  if (loading) {
    return (
      <div className="detail-container">
        <div className="loading-detail">Cargando detalles de la tarea...</div>
      </div>
    );
  }

  if (error || !task) {
    return (
      <div className="detail-container">
        <button className="back-btn" onClick={() => router.push("/")}>
          ← Volver al inicio
        </button>
        <div className="error-container">
          <div className="error-title">Tarea no encontrada.</div>
          <p>La tarea que estás buscando no existe o fue eliminada.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="detail-container">
      <button className="back-btn" onClick={() => router.push("/")}>
        ← Volver al inicio
      </button>

      <div className="detail-card">
        <div className="detail-header">
          <h1 className="detail-title">{task.title}</h1>
          <span className={`badge state-${task.state}`}>
            {task.state === "pending"
              ? "Pendiente"
              : task.state === "inProgress"
              ? "En Progreso"
              : "Terminado"}
          </span>
        </div>

        <div className="detail-dates">
          <div className="date-block">
            <span className="date-label">Fecha de Inicio</span>
            <span className="date-value">{formatDate(task.startDate)}</span>
          </div>
          <div className="date-block">
            <span className="date-label">Fecha de Fin</span>
            <span className="date-value">{formatDate(task.endDate)}</span>
          </div>
        </div>

        <div className="comments-section">
          <h2 className="comments-title">
            Comentarios ({comments.length})
          </h2>

          <CommentList comments={comments} />

          <CommentForm onSubmit={handleAddComment} />
        </div>
      </div>
    </div>
  );
}
