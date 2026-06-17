interface TaskComment {
  _id: string;
  todoId: string;
  content: string;
  createdAt: string;
}

interface CommentListProps {
  comments: TaskComment[];
}

export const CommentList = ({ comments }: CommentListProps) => {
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

  if (comments.length === 0) {
    return (
      <div className="no-comments">
        No hay comentarios aún. ¡Sé el primero en comentar!
      </div>
    );
  }

  return (
    <div className="comments-list">
      {comments.map((comment) => (
        <div key={comment._id} className="comment-item">
          <div className="comment-header">
            <span className="comment-author">Usuario</span>
            <span>{formatDate(comment.createdAt)}</span>
          </div>
          <div className="comment-content">{comment.content}</div>
        </div>
      ))}
    </div>
  );
};
