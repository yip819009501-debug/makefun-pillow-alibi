import { writeFileSync as fileTestimony } from "node:fs";
const alibi = "Your Honor, I never held him down; " + "he came back at 3 a.m. smelling of instant noodles and asked me to lie to his alarm.";
fileTestimony("/output/entry.txt", alibi);
console.log("testimony entered:", alibi.length, "chars");
