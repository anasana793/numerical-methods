import { parseFunction } from "../utils/parseFunction";

export function bisection(fx, xl, xu, tol, maxIter) {
  const results = [];
  let xr, error = null;

  for (let i = 0; i < maxIter; i++) {
    xr = (xl + xu) / 2;

    const fxl = parseFunction(fx, xl);
    const fxu = parseFunction(fx, xu); 
    const fxr = parseFunction(fx, xr);

    if (i > 0) {
      error = Math.abs((xr - results[i - 1].xr) / xr);
    }


    results.push({ i, xl, xu, fxl, fxu, xr, fxr, error });

    if (Math.abs(fxr) < Number.EPSILON || (error !== null && error < tol)) break;

    if (fxl * fxr < 0) {
      xu = xr;
    } else {
      xl = xr;
    }
  }

  return results; 
}
