// 简单的内存任务存储：演示异步任务（图像/视频）。生产应使用持久化任务队列（如 Redis + worker）。
export interface Task {
  id: string;
  kind: string;
  status: "queued" | "running" | "completed" | "failed";
  result?: any;
  error?: string;
}

const tasks = new Map<string, Task>();

export function createTask(kind: string): Task {
  const id = `task_${Math.random().toString(36).slice(2)}${Date.now().toString(36)}`;
  const t: Task = { id, kind, status: "queued" };
  tasks.set(id, t);
  // 模拟异步：短暂 delay 后变为 completed
  setTimeout(() => {
    t.status = "completed";
    if (kind === "image") {
      t.result = {
        url: "https://placehold.co/1024x1024/violet/white?text=Nano+Banana",
        b64_json: null,
      };
    } else if (kind === "video") {
      t.result = {
        url: "https://placehold.co/1280x720/violet/white?text=Video",
        duration: 12,
      };
    }
  }, 1500);
  return t;
}

export function getTask(id: string): Task | undefined {
  return tasks.get(id);
}
