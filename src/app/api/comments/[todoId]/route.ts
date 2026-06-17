import Comment from "@/database/models/comment";
import connectionDB from "@/lib/database";

await connectionDB();

export async function GET(
  request: Request,
  { params }: { params: Promise<{ todoId: string }> }
) {
  try {
    const { todoId } = await params;
    const comments = await Comment.find({ todoId }).sort({ createdAt: 1 });

    return Response.json({
      data: comments,
      code: 200,
      message: "Success",
    });
  } catch (error: any) {
    return Response.json({ error: error.message, code: 500 }, { status: 500 });
  }
}
