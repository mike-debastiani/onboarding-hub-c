import fs from "node:fs";
import path from "node:path";

type SetupEntry = {
  name: string;
  done: boolean;
  completedAt: string | null;
};

const STATUS_DIR = path.join(process.cwd(), "src", "data", "setup-status");

// Each team member has their own JSON file, so parallel edits never conflict.
function loadEntries(): SetupEntry[] {
  return fs
    .readdirSync(STATUS_DIR)
    .filter((file) => file.endsWith(".json"))
    .map(
      (file) =>
        JSON.parse(
          fs.readFileSync(path.join(STATUS_DIR, file), "utf-8"),
        ) as SetupEntry,
    )
    .sort((a, b) => a.name.localeCompare(b.name));
}

export default function Home() {
  const entries = loadEntries();
  const doneCount = entries.filter((entry) => entry.done).length;

  return (
    <div className="flex flex-1 flex-col items-center bg-zinc-50 font-sans dark:bg-black">
      <main className="w-full max-w-xl px-6 py-24">
        <h1 className="text-3xl font-semibold tracking-tight text-black dark:text-zinc-50">
          Onboarding Hub
        </h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          Setup-Status des Teams: {doneCount} von {entries.length} fertig
        </p>

        <ul className="mt-8 divide-y divide-zinc-200 rounded-lg border border-zinc-200 bg-white dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-950">
          {entries.map((entry) => (
            <li
              key={entry.name}
              className="flex items-center justify-between px-4 py-3"
            >
              <span className="font-medium text-black dark:text-zinc-50">
                {entry.name}
              </span>
              {entry.done ? (
                <span className="text-sm text-green-700 dark:text-green-400">
                  ✅ Setup geklappt
                  {entry.completedAt ? ` (${entry.completedAt})` : ""}
                </span>
              ) : (
                <span className="text-sm text-zinc-500">⏳ Noch offen</span>
              )}
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
