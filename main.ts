// Pitch the 1 kg High-Protein Pizza — variant B.
// Ground turkey with a cottage cheese base and wilted spinach.
import * as fs from "node:fs";
import * as path from "node:path";

function abort(msg: string): never {
  throw new Error(msg);
}

const PITCH_TEXT =
  "This 1 kg high-protein pizza builds its base from blended cottage cheese and oat flour, pre-baked until golden, then tops it with seasoned ground turkey, wilted spinach, tomato sauce and mozzarella. The kilo carries around 240 g of protein: turkey supplies the bulk, cottage cheese doubles as crust and topping, and spinach adds iron and volume for almost no calories. It bakes in 20 minutes at 220C, edges crisping while the turkey stays juicy, and it deserves the oven because it turns diet food into dinner — a full, satisfying pizza that hits a lifter's protein target in one sitting.";

const len = PITCH_TEXT.length;
if (len < 1) abort("pitch empty");
if (!PITCH_TEXT.includes("240 g of protein")) abort("pitch must state protein");
if (!PITCH_TEXT.includes("20 minutes")) abort("pitch must state bake time");
if (len > 600) abort(`pitch too long: ${len} chars, max 600`);
if (/\r|\n/.test(PITCH_TEXT)) abort("pitch must be one paragraph");

const destDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(destDir, { recursive: true });
const destFile = path.join(destDir, "entry.txt");
fs.writeFileSync(destFile, PITCH_TEXT, "utf8");
const verify = fs.readFileSync(destFile, "utf8");
if (verify !== PITCH_TEXT) abort("entry.txt does not match pitch");
console.log(`pizza pitch B written (${len} chars) to ${destFile}`);
