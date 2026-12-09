import fs from "node:fs";
import path from "node:path";
import Invitation from "./Invitation";

const ART = [
  "sky",
  "clouds-back",
  "clouds-front",
  "birds",
  "palms",
  "temple",
  "deepasthambham",
  "couple",
  "paddy",
  "river",
  "vallam",
  "nilavilakku",
  "jasmine",
  "portrait",
];

export default function Home() {
  const dir = path.join(process.cwd(), "public", "art");
  const available = Object.fromEntries(
    ART.map((name) => [name, fs.existsSync(path.join(dir, `${name}.webp`))]),
  );

  return <Invitation available={available} />;
}
