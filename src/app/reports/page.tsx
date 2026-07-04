import ReportsTable from "@/components/ReportsTable";

export default function ReportsPage() {
  const reports = [
    {
      id: 1,
      subject: "Welcome Email",
      sent: 50,
      failed: 2,
      date: "2026-07-04",
    },
    {
      id: 2,
      subject: "Promotion Campaign",
      sent: 120,
      failed: 5,
      date: "2026-07-03",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">
        📊 Email Reports
      </h1>

      <ReportsTable reports={reports} />
    </div>
  );
}