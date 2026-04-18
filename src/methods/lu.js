
/**
 * LU Decomposition (Doolittle) + forward/backward substitution.
 * Input: the same augmented‑matrix string format as solveGauss.
 *
 * @param {string} matrixString
 * @returns {{ L: number[][], U: number[][], solution: number[] }}
 * @throws إذا كان هناك صفّ أو عمود صفري في القطر.
 */
export function solveLU(matrixString) {
  if (!matrixString) throw new Error("Please enter the matrix");

  const matrix = matrixString
    .split(";")
    .map((row) => row.split(",").map((v) => Number(v.trim())));

  const n = matrix.length;
  if (matrix[0].length !== n + 1) {
    throw new Error(
      "Invalid matrix dimensions. Expected augmented matrix (n × n+1)."
    );
  }


  const A = [];
  const B = [];
  for (let i = 0; i < n; i++) {
    A[i] = matrix[i].slice(0, n);
    B[i] = matrix[i][n];
  }


  const L = Array.from({ length: n }, () => Array(n).fill(0));
  const U = Array.from({ length: n }, () => Array(n).fill(0));


  for (let i = 0; i < n; i++) {

    for (let k = i; k < n; k++) {
      let sum = 0;
      for (let j = 0; j < i; j++) sum += L[i][j] * U[j][k];
      U[i][k] = A[i][k] - sum;
    }


    for (let k = i; k < n; k++) {
      if (i === k) {
        L[i][i] = 1; 
      } else {
        let sum = 0;
        for (let j = 0; j < i; j++) sum += L[k][j] * U[j][i];
        if (Math.abs(U[i][i]) < Number.EPSILON) {
          throw new Error(`Zero pivot encountered at U[${i}][${i}]`);
        }
        L[k][i] = (A[k][i] - sum) / U[i][i];
      }
    }
  }


  const Y = Array(n).fill(0);
  for (let i = 0; i < n; i++) {
    let sum = 0;
    for (let j = 0; j < i; j++) sum += L[i][j] * Y[j];
    Y[i] = B[i] - sum;
  }


  const X = Array(n).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    let sum = 0;
    for (let j = i + 1; j < n; j++) sum += U[i][j] * X[j];
    if (Math.abs(U[i][i]) < Number.EPSILON) {
      throw new Error(`Zero pivot encountered at U[${i}][${i}]`);
    }
    X[i] = (Y[i] - sum) / U[i][i];
  }

  return { L, U, solution: X };
}
