import Link from "next/link";

export default function HomePage() {
  return (
    <main style={{ padding: 30, color: "white" }}>
      <h1>Home</h1>
      <Link className="border" href="/login">Login ga o‘tish</Link>
    </main>
  );
}