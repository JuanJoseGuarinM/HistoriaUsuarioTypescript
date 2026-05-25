import { useState, useEffect } from "react";
import "../styles/Card.css";

interface CardProps {
    description: string;
    state: "pending" | "inProgress" | "done";
    id: string;
    handleStart: (id: string) => void;
    handleComplete: (id: string) => void;
    handleDelete: (id: string) => void;
}

export const Card = ({
    description,
    state,
    id,
    handleStart,
    handleComplete,
    handleDelete
}: CardProps) => {
    const [segundos, setSegundos] = useState(0);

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
            </div>
        </div>
    );
};