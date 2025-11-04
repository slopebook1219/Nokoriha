import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-zinc-50 dark:bg-black text-center">
      <h1 className="text-2xl font-bold mb-6 text-green-600">🌿 Nokoriha</h1>
      <p className="mb-8 text-gray-600 dark:text-gray-300">
        カメラをかざして剪定ポイントを見つけましょう。
      </p>
      <Link
        href="/scan"
        className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition"
      >
        カメラを起動する
      </Link>
    </div>
  );
}
