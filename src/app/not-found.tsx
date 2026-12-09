import Link from "next/link";
export default function NotFound() {
  return (
    <div className="container-app py-24 text-center">
      <div className="text-6xl">🧭</div>
      <h1 className="mt-4 text-2xl font-bold">We couldn't find that page</h1>
      <p className="mt-2 text-gray-600">It may have moved, or the link may be wrong.</p>
      <Link href="/" className="btn-primary mt-6">Back to home</Link>
    </div>
  );
}
