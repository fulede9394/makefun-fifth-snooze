// Memo from the alarm clock, filed after the fifth snooze.
import { promises as asyncFs } from "node:fs";
import { join as joinPath } from "node:path";

const clockMemo = {
  snoozesEndured: 5,
  get verdict(): string {
    return (
      `Fifth snooze. Bold. I've updated your calendar: ` +
      `'9 a.m. meeting' is now 'public apology with slides.' I quit at six.`
    );
  },
};

async function fileMemo(body: string): Promise<void> {
  const destinations = ["/output", joinPath(process.cwd(), "output")];
  for (const folder of destinations) {
    try {
      await asyncFs.mkdir(folder, { recursive: true });
      await asyncFs.writeFile(joinPath(folder, "entry.txt"), body + "\n", "utf8");
      console.log(`memo filed in ${folder} after ${clockMemo.snoozesEndured} snoozes`);
      return;
    } catch {
      continue;
    }
  }
  throw new Error("clock could not file its memo anywhere");
}

await fileMemo(clockMemo.verdict);
