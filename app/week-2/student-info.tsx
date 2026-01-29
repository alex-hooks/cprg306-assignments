import Link from "next/link";

export default function Studentinfo() {
  return (
    <div>
      <p>Name: Alex Hooks</p>
      <p>
        GitHub:{" "}
        <Link href="https://github.com/alex-hooks?tab=repositories">
          My Github Link
        </Link>
      </p>
    </div>
  );
}
