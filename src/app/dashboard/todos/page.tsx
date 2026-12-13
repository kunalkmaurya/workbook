import { TodosOverview } from "@/components/todos/todos-overview";
import { requireAuth } from "@/lib/auth";
import { getTodosSnapshot } from "@/lib/todos-db";

export default async function TodosPage() {
  const user = await requireAuth();
  const snapshot = await getTodosSnapshot(user.id);
  return <TodosOverview snapshot={snapshot} />;
}
