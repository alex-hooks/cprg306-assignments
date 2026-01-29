import Link from "next/link";

export default function Page() {
  return (
    <main>
      <h1>CPRG306: Web Development 2 - Assignments</h1>
      <Link href="/week-2">
        <button type="button">Week 2 Assignment</button>
      </Link>
      <div>
      <Link href="/week-3">
        <button type="button">Week 3 Assignment</button>
      </Link>
      </div>
    </main>
  );
}
