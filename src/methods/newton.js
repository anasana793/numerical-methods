import { evaluate, derivative } from "mathjs";

export function newton(fx, x0, tol, maxIter) {
  const dfxExpr = derivative(fx, "x").toString();
  const results = [];
  let xi = x0;
  let error = null;

  for (let i = 0; i < maxIter; i++) {
    const fxi = evaluate(fx, { x: xi });
    const dfxi = evaluate(dfxExpr, { x: xi });

    if (Math.abs(dfxi) < Number.EPSILON) {
      throw new Error(`Derivative is zero at iteration ${i}`);
    }

    const xr = xi - fxi / dfxi;

 
    if (i > 0) {
      error = Math.abs((xr - xi) / xr);
    }


    results.push({ 
      i, 
      xi, 
      fxi, 
      dfxi, 
      xr, 
      error 
    });

    if (error !== null && error < tol) break;


    xi = xr;
  }

  return results;
}
