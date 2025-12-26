import fs from "node:fs/promises";
import path from "node:path";
export default async (paths: string[]) => {
  const allPaths: Record<string, Array<string>> = {}; // { level: [paths] }

  async function walk(currentPath: string, level = 0) {
    const stat = await fs.stat(currentPath);

    if (!allPaths[level]) allPaths[level] = [];

    if (stat.isDirectory()) {
      const entries = await fs.readdir(currentPath);
      for (const entry of entries) {
        await walk(path.join(currentPath, entry), level + 1);
      }
    } else {
      allPaths[level].push(currentPath);
    }
  }

  for (const p of paths) {
    await walk(p, 0);
  }
  return allPaths;
};
