import { useState } from "react";

interface CommentFormProps {
  onSubmit: (content: string) => Promise<void>;
}

export const CommentForm = ({ onSubmit }: CommentFormProps) => {
  const [commentText, setCommentText] = useState("");
  const [submittingComment, setSubmittingComment] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = commentText.trim();
    if (!trimmed) return;

    setSubmittingComment(true);
    try {
      await onSubmit(trimmed);
      setCommentText("");
    } catch (err) {
      console.error(err);
    } finally {
      setSubmittingComment(false);
    }
  };

  return (
    <form className="comment-form" onSubmit={handleSubmit}>
      <textarea
        className="comment-textarea"
        placeholder="Escribe tu comentario aquí..."
        value={commentText}
        onChange={(e) => setCommentText(e.target.value)}
        required
        disabled={submittingComment}
      />
      <button
        type="submit"
        className="comment-submit-btn"
        disabled={submittingComment || !commentText.trim()}
      >
        {submittingComment ? "Comentando..." : "Comentar"}
      </button>
    </form>
  );
};
