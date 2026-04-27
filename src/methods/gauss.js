
export function solveGauss(matrixString) {

  if (matrixString == null) {
    const textarea = document.getElementById("matrix");
    if (!textarea) {

      throw new Error('Element with id="matrix" not found and no matrix string supplied');
    }
    matrixString = textarea.value;
  }

  if (!matrixString) throw new Error("Enter matrix");

  const A = matrixString
    .split(";")
    .map((row) => row.split(",").map((v) => Number(v.trim())));

  const n = A.length;


  if (A[0].length !== n + 1) {
    throw new Error(
      "Invalid matrix dimensions. Expected augmented matrix (n × n+1)."
    );
  }


  for (let i = 0; i < n; i++) {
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


  if (typeof window !== "undefined" && typeof window.displayGaussMatrix === "function") {
    window.displayGaussMatrix(A, X);
  } else {
    console.log("Final (row‑reduced) matrix:", A);
    console.log("Solution vector X:", X);
  }


  return { finalMatrix: A, solution: X };
}
