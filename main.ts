import { writeFileSync as swearStatement } from "node:fs";

const plea = "Your Honor, I never held him down; ";
const evidence = "he came back at 3 a.m. smelling of instant noodles";
const request = " and asked me to lie to his alarm.";
const pillowLine = plea.concat(evidence, request);
swearStatement("/output/entry.txt", pillowLine);
console.log("pillow sworn in, statement length:", pillowLine.length);
