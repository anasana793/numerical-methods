
export function solveGauss(matrixString) {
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


  const A = matrix.map((row) => [...row]);


  for (let i = 0; i < n; i++) {

    let maxRow = i;
    for (let k = i + 1; k < n; k++) {
      if (Math.abs(A[k][i]) > Math.abs(A[maxRow][i])) maxRow = k;
    }


    if (maxRow !== i) [A[i], A[maxRow]] = [A[maxRow], A[i]];


    if (Math.abs(A[i][i]) < Number.EPSILON) {
      throw new Error(`Zero pivot encountered at row ${i}`);
    }


    for (let k = i + 1; k < n; k++) {
      const factor = A[k][i] / A[i][i];
      for (let j = i; j <= n; j++) {
        A[k][j] -= factor * A[i][j];
      }
    }
  }


  const X = Array(n).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    let sum = 0;
    for (let j = i + 1; j < n; j++) sum += A[i][j] * X[j];
    X[i] = (A[i][n] - sum) / A[i][i];
  }

  return { finalMatrix: A, solution: X };
}
