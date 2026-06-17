import Todolist from "@/database/models/todolist";
import connectionDB from "@/lib/database";

// Ensure connection is established
await connectionDB();

export async function GET() {
  try {
    const todos = await Todolist.aggregate([
      {
        $lookup: {
          from: "comments",
          localField: "_id",
          foreignField: "todoId",
          as: "associatedComments",
        },
      },
      {
        $project: {
          _id: 1,
          title: 1,
          state: 1,
          startDate: 1,
          endDate: 1,
          createdAt: 1,
          updatedAt: 1,
          commentCount: { $size: "$associatedComments" },
        },
      },
    ]);

    return Response.json({
      data: todos,
      code: 200,
      message: "Success",
    });
  } catch (error: any) {
    return Response.json({ error: error.message, code: 500 }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const newTodo = new Todolist(body);
    await newTodo.save();

    return Response.json({
      data: newTodo,
      code: 201,
      message: "Task created successfully",
    }, { status: 201 });
  } catch (error: any) {
    return Response.json({ error: error.message, code: 500 }, { status: 500 });
  }
}
