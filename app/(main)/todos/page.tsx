import type { Metadata } from "next";
import { cookies } from "next/headers";
import { Suspense } from "react";
import { createClient } from "@/utils/supabase/server";

export const metadata: Metadata = {
  title: "할 일 | 한입 링크",
};

async function TodoList() {
  const supabase = createClient(await cookies());
  const { data: todos, error } = await supabase.from("todos").select("id, name");

  if (error) {
    return (
      <p role="alert">
        {error.code === "PGRST205"
          ? "할 일 목록이 아직 준비되지 않았습니다."
          : "할 일을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요."}
      </p>
    );
  }

  if (!todos.length) return <p>등록된 할 일이 없습니다.</p>;

  return (
    <ul className="list-disc space-y-2 pl-5">
      {todos.map((todo) => (
        <li key={todo.id} className="wrap-anywhere">{todo.name}</li>
      ))}
    </ul>
  );
}

export default function TodosPage() {
  return (
    <section className="flex flex-col gap-8">
      <h1 className="text-[30px] font-bold leading-[1.2]">할 일</h1>
      <Suspense fallback={<p role="status">할 일을 불러오는 중입니다.</p>}>
        <TodoList />
      </Suspense>
    </section>
  );
}
