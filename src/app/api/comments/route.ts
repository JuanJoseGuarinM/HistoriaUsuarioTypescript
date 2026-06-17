import Comment from "@/database/models/comment";
import connectionDB from "@/lib/database";

await connectionDB();

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { todoId, content } = body;

    if (!todoId || !content) {
      return Response.json(
        { error: "todoId and content are required", code: 400 },
        { status: 400 }
      );
    }

    const newComment = new Comment({
      todoId,
      content,
    });
    await newComment.save();

    return Response.json(
      {
        data: newComment,
        code: 201,
        message: "Comment created successfully",
      },
      { status: 201 }
    );
  } catch (error: any) {
    return Response.json({ error: error.message, code: 500 }, { status: 500 });
  }
}
