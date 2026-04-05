import path from "path";
import dotenv from "dotenv";

type PkgProcess = NodeJS.Process & { pkg?: boolean };

/** Répertoire d’installation : dossier de l’exe (pkg) ou racine du projet. */
export function getAppRoot(): string {
  if ((process as PkgProcess).pkg) {
    return path.dirname(process.execPath);
  }
  const entry = process.argv[1];
  if (!entry) {
    return process.cwd();
  }
  const entryDir = path.dirname(path.resolve(entry));
  if (path.basename(entryDir) === "dist-server") {
    return path.dirname(entryDir);
  }
  return entryDir;
}

dotenv.config({ path: path.join(getAppRoot(), ".env") });

if ((process as PkgProcess).pkg) {
  process.env.NODE_ENV = "production";
}
