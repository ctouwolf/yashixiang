import { NextRequest } from "next/server";
import { authorize } from "@/lib/auth";
import { getTask } from "@/lib/tasks";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: NextRequest, { params }: { params: Promise<{ taskId: string }> }) {
  const auth = await authorize(req);
  if (auth.error) return Response.json(auth.error.json, { status: auth.error.status });

  const { taskId } = await params;
  const task = getTask(taskId);
  if (!task) return Response.json({ error: { message: "任务不存在", type: "not_found" } }, { status: 404 });

  return Response.json(
    task.status === "completed"
      ? { id: task.id, status: task.status, data: [task.result] }
      : { id: task.id, status: task.status }
  );
}
