type Report = {
  id: number;
  subject: string;
  sent: number;
  failed: number;
  date: string;
};

export default function ReportsTable({
  reports,
}: {
  reports: Report[];
}) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-3">Subject</th>
            <th className="border p-3">Sent</th>
            <th className="border p-3">Failed</th>
            <th className="border p-3">Date</th>
          </tr>
        </thead>

        <tbody>
          {reports.map((report) => (
            <tr key={report.id}>
              <td className="border p-3">{report.subject}</td>
              <td className="border p-3 text-green-600">
                {report.sent}
              </td>
              <td className="border p-3 text-red-600">
                {report.failed}
              </td>
              <td className="border p-3">{report.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}