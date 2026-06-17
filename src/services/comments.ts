export const getComments = async (todoId: string) => {
  try {
    const res = await fetch(`/api/comments/${todoId}`);
    if (!res.ok) {
      throw new Error("Failed to fetch comments");
    }
    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Error in getComments service:", error);
    return { data: [], error };
  }
};

export const addComment = async (todoId: string, content: string) => {
  try {
    const res = await fetch("/api/comments", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ todoId, content }),
    });
    if (!res.ok) {
      throw new Error("Failed to add comment");
    }
    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Error in addComment service:", error);
    return { error };
  }
};
