import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white px-6 py-4 shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold">
          📧 Bulk Email Sender
        </h1>

        <div className="flex gap-6">
          <Link href="/" className="hover:text-gray-200">
            Compose
          </Link>

          <Link href="/reports" className="hover:text-gray-200">
            Reports
          </Link>

          <Link href="/configs" className="hover:text-gray-200">
            My Configs
          </Link>

          <Link href="/login" className="hover:text-gray-200">
            Login
          </Link>
        </div>
      </div>
    </nav>
  );
}