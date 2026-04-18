import { parseFunction } from "../utils/parseFunction";

export function falsePosition(fx, xl, xu, tol, maxIter) {
  const results = [];
  let xr, error = null;

  const fxl0 = parseFunction(fx, xl);
  const fxu0 = parseFunction(fx, xu);
  if (fxl0 * fxu0 > 0) {
    throw new Error("Root is not bracketed in the given interval.");
  }

  for (let i = 0; i < maxIter; i++) {
    const fxl = parseFunction(fx, xl);
    const fxu = parseFunction(fx, xu);
    
    // False Position Formula
    xr = xu - (fxu * (xl - xu)) / (fxl - fxu);
    const fxr = parseFunction(fx, xr);

    if (i > 0) {
      error = Math.abs((xr - results[i - 1].xr) / xr);
    }

    // Store ALL data to match the textbook table
    results.push({ i, xl, fxl, xu, fxu, xr, fxr, error });

    // Stop if root found or error is small enough
    if (Math.abs(fxr) < Number.EPSILON || (error !== null && error < tol)) break;

    // Update bounds
    if (fxl * fxr < 0) {
      xu = xr;
    } else {
      xl = xr;
    }
  }

  return results;
}
