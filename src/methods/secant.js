import { parseFunction } from "../utils/parseFunction";

export function secant(fx, x0, x1, tol, maxIter) {
  const results = [];
  let error = null;

  let f0 = parseFunction(fx, x0);
  let f1 = parseFunction(fx, x1);


  results.push({ 
    i: 0, 
    x_prev: x0, f_prev: f0, 
    x_curr: x1, f_curr: f1, 
    error: null 
  });

  for (let i = 1; i < maxIter; i++) {
    const denominator = f1 - f0;
    if (Math.abs(denominator) < Number.EPSILON) {
      throw new Error(`Denominator became zero`);
    }

    const xr = x1 - f1 * (x1 - x0) / denominator;
    const fxr = parseFunction(fx, xr);

    error = Math.abs((xr - x1) / xr);


    results.push({ 
      i, 
      x_prev: x1, f_prev: f1, 
      x_curr: xr, f_curr: fxr, 
      error: error 
    });

    if (error !== null && error < tol) break;

    x0 = x1; f0 = f1;
    x1 = xr; f1 = fxr;
  }

  return results;
}
