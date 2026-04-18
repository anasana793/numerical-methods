import { evaluate } from "mathjs";

export function parseFunction(expr, x) {
  return evaluate(expr, { x });
}