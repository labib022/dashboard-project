import Sidebar from "../components/Sidebar";
import ThemeToggle from "../components/ThemeToggle";

export default function Settings() {
  return (
    <div className="flex">
      <Sidebar />

      <div className="p-6 w-full">
        <h1 className="text-3xl font-bold mb-6">Settings</h1>

        <ThemeToggle />
      </div>
    </div>
  );
}
