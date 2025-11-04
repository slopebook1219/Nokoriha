import Link from "next/link";

export default function Result() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-zinc-50 dark:bg-black text-center">
      <h2 className="text-xl font-semibold mb-4 text-green-600">🌿 結果画面</h2>
      <p className="mb-6 text-gray-600 dark:text-gray-300">
        剪定ポイントがここに表示されます（仮）。
      </p>

      <Link
        href="/scan"
        className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition"
      >
        もう一度撮影する
      </Link>

      <Link
        href="/"
        className="mt-6 text-sm text-gray-500 hover:text-gray-700 transition"
      >
        ← ホームへ戻る
      </Link>
    </div>
  );
}
