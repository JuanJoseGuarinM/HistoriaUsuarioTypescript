import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import "../styles/Card.css";

interface CardProps {
    description: string;
    state: "pending" | "inProgress" | "done";
    id: string;
    commentCount?: number;
    handleStart: (id: string) => void;
    handleComplete: (id: string) => void;
    handleDelete: (id: string) => void;
}

export const Card = ({
    description,
    state,
    id,
    commentCount = 0,
    handleStart,
    handleComplete,
    handleDelete
}: CardProps) => {
    const [segundos, setSegundos] = useState(0);
    const router = useRouter();

    useEffect(() => {
        if (state === "inProgress") {
            const timer = setInterval(() => {
                setSegundos((prev) => prev + 1);
            }, 1000);
            return () => clearInterval(timer);
        }
    }, [state]);

    return (
        <div className="card-container">
            <h3 className="card-title">{description}</h3>
            <div className="card-info">
                <span className={`badge state-${state}`}>
                    {state === "pending" ? "Pendiente" : state === "inProgress" ? "En Progreso" : "Terminado"}
                </span>
                <span className="badge comments-badge">
                    💬 {commentCount} {commentCount === 1 ? "comentario" : "comentarios"}
                </span>
                {(state === "inProgress" || state === "done") && (
                    <span className="card-timer">Tiempo: {segundos}s</span>
                )}
            </div>
            <div className="card-actions">
                {state === "pending" && (
                    <button className="btn btn-start" onClick={() => { handleStart(id) }}>Iniciar Tarea</button>
                )}
                {state === "inProgress" && (
                    <button className="btn btn-complete" onClick={() => { handleComplete(id) }}>Terminar Tarea</button>
                )}
                {state === "done" && (
                    <button className="btn btn-delete" onClick={() => { handleDelete(id) }}>Eliminar Tarea</button>
                )}
                <button className="btn btn-details" onClick={() => router.push(`/todolist/${id}`)}>
                    Ver detalles
                </button>
            </div>
        </div>
    );
};