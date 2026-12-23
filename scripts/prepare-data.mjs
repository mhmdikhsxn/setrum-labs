import fs from "node:fs";
import path from "node:path";

const dataDir = path.join(process.cwd(), "src", "data");
const targetFile = path.join(dataDir, "students.json");
const exampleFile = path.join(dataDir, "students.example.json");

if (!fs.existsSync(targetFile)) {
  fs.mkdirSync(dataDir, { recursive: true });
  const envJson = process.env.TKA_STUDENTS_JSON?.trim();

  if (envJson) {
    JSON.parse(envJson); // validate JSON before writing
    fs.writeFileSync(targetFile, envJson, "utf8");
    console.log("[prepare-data] Wrote src/data/students.json from TKA_STUDENTS_JSON env.");
  } else if (fs.existsSync(exampleFile)) {
    fs.copyFileSync(exampleFile, targetFile);
    console.log("[prepare-data] TKA_STUDENTS_JSON not set; using students.example.json fallback.");
  }
}
