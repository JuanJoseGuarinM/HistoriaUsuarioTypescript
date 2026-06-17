import Todolist from "@/database/models/todolist";
import connectionDB from "@/lib/database";

await connectionDB();

export async function GET(
  request: Request,
  { params }: { params: Promise<{ dato: string }> }
) {
  try {
    const { dato } = await params;
    // Check if it's a valid MongoDB ObjectId
    const isObjectId = dato.length === 24 && /^[0-9a-fA-F]{24}$/.test(dato);
    const query = isObjectId ? { _id: dato } : { id: dato };

    const todo = await Todolist.findOne(query);
    if (!todo) {
      return Response.json({ error: "Task not found", code: 404 }, { status: 404 });
    }

    return Response.json({
      data: todo,
      code: 200,
      message: "Success",
    });
  } catch (error: any) {
    return Response.json({ error: error.message, code: 500 }, { status: 500 });
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ dato: string }> }
) {
  try {
    const { dato } = await params;
    const body = await request.json();
    const isObjectId = dato.length === 24 && /^[0-9a-fA-F]{24}$/.test(dato);
    const query = isObjectId ? { _id: dato } : { id: dato };

    const updatedTodo = await Todolist.findOneAndUpdate(query, body, { new: true });
    if (!updatedTodo) {
      return Response.json({ error: "Task not found", code: 404 }, { status: 404 });
    }

    return Response.json({
      data: updatedTodo,
      code: 200,
      message: "Task updated successfully",
    });
  } catch (error: any) {
    return Response.json({ error: error.message, code: 500 }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ dato: string }> }
) {
  try {
    const { dato } = await params;
    const isObjectId = dato.length === 24 && /^[0-9a-fA-F]{24}$/.test(dato);
    const query = isObjectId ? { _id: dato } : { id: dato };

    const result = await Todolist.deleteOne(query);
    if (result.deletedCount === 0) {
      return Response.json({ error: "Task not found", code: 404 }, { status: 404 });
    }

    return Response.json({
      code: 200,
      message: "Task deleted successfully",
    });
  } catch (error: any) {
    return Response.json({ error: error.message, code: 500 }, { status: 500 });
  }
}
