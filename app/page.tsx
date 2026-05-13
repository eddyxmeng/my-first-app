import { supabase } from "@/lib/supabase";

export default async function Home() {
  const { data: greetings, error } = await supabase
    .from("greetings")
    .select("*")
    .order("id");

  if (error) {
    return (
      <main className="min-h-screen flex items-center justify-center p-8">
        <p className="text-red-600">Error: {error.message}</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8 gap-8 bg-gray-50">
      <h1 className="text-4xl font-bold">Hello, I'm Eddy 👋</h1>
      <p className="text-gray-600">来自 Supabase 的问候：</p>
      <ul className="space-y-3 max-w-md w-full">
        {greetings?.map((g) => (
          <li
            key={g.id}
            className="bg-white px-6 py-4 rounded-lg shadow border border-gray-100"
          >
            <p className="text-lg">{g.message}</p>
            <p className="text-xs text-gray-400 mt-2">
              {new Date(g.created_at).toLocaleString("zh-CN")}
            </p>
          </li>
        ))}
      </ul>
    </main>
  );
}