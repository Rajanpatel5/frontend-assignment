import Navbar from "@/components/Navbar";
import ComposeEmail from "@/components/ComposeEmail";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="max-w-6xl mx-auto p-6">
        <ComposeEmail />
      </div>
    </div>
  );
}