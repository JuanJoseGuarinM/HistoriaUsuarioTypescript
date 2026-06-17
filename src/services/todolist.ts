export const getTodoList = async () => {
  try {
    const res = await fetch("/api/todolist");
    if (!res.ok) {
      throw new Error("Failed to fetch todo list");
    }
    return await res.json();
  } catch (error) {
    console.error("Error in getTodoList service:", error);
    return { data: [] };
  }
};

export const getTodoListById = async (id: string) => {
  try {
    const res = await fetch(`/api/todolist/${id}`);
    if (!res.ok) {
      throw new Error(`Failed to fetch todo item with ID: ${id}`);
    }
    return await res.json();
  } catch (error) {
    console.error("Error in getTodoListById service:", error);
    return { error };
  }
};

export const createTodo = async (todoData: { title: string; state?: string }) => {
  try {
    const res = await fetch("/api/todolist", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(todoData),
    });
    if (!res.ok) {
      throw new Error("Failed to create todo item");
    }
    return await res.json();
  } catch (error) {
    console.error("Error in createTodo service:", error);
    return { error };
  }
};

export const updateTodo = async (id: string, updates: any) => {
  try {
    const res = await fetch(`/api/todolist/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updates),
    });
    if (!res.ok) {
      throw new Error(`Failed to update todo item with ID: ${id}`);
    }
    return await res.json();
  } catch (error) {
    console.error("Error in updateTodo service:", error);
    return { error };
  }
};

export const deleteTodo = async (id: string) => {
  try {
    const res = await fetch(`/api/todolist/${id}`, {
      method: "DELETE",
    });
    if (!res.ok) {
      throw new Error(`Failed to delete todo item with ID: ${id}`);
    }
    return await res.json();
  } catch (error) {
    console.error("Error in deleteTodo service:", error);
    return { error };
  }
};
