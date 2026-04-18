// src/methods/fixedPoint.js
import { parseFunction } from "../utils/parseFunction";

export function fixedPoint(gx, x0, tol, maxIter) {
  const results = [];
  let xi = x0;
  let error = null;

  for (let i = 0; i < maxIter; i++) {
    const xr = parseFunction(gx, xi);

    if (i > 0) {
      error = Math.abs((xr - xi) / xr);
    }

    results.push({ i, xr, error });

    if (error !== null && error < tol) break;

    xi = xr;
  }

  return results;
}
