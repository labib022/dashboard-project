import Sidebar from "../components/Sidebar";
import useLogs from "../hooks/useLogs";

export default function Logs() {
  const logs = useLogs();

  return (
    <div className="flex">
      <Sidebar />

      <div className="p-6 w-full">
        <h1 className="text-3xl font-bold mb-6">
          Activity Logs
        </h1>

        <table className="w-full bg-white shadow rounded">
          <thead>
            <tr className="border-b">
              <th className="p-3">Admin</th>
              <th className="p-3">Action</th>
              <th className="p-3">Time</th>
            </tr>
          </thead>

          <tbody>
            {logs.map((log) => (
              <tr key={log.id} className="border-b text-center">
                <td className="p-3">{log.email}</td>
                <td className="p-3">{log.action}</td>

                <td className="p-3">
                  {log.createdAt?.toDate().toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
