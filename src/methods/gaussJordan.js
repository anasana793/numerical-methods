
export function solveGaussJordan(matrixString) {
  if (!matrixString) throw new Error("Please enter the matrix.");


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


  for (let col = 0; col < n; col++) {

    let pivotRow = col;
    for (let r = col + 1; r < n; r++) {
      if (Math.abs(A[r][col]) > Math.abs(A[pivotRow][col])) pivotRow = r;
    }


    if (Math.abs(A[pivotRow][col]) < Number.EPSILON) {
      throw new Error(`Zero pivot encountered at column ${col}.`);
    }


    if (pivotRow !== col) {
      [A[col], A[pivotRow]] = [A[pivotRow], A[col]];
    }


    const pivot = A[col][col];
    for (let j = col; j <= n; j++) {
      A[col][j] /= pivot;
    }


    for (let r = 0; r < n; r++) {
      if (r === col) continue; 
      const factor = A[r][col];
      for (let j = col; j <= n; j++) {
        A[r][j] -= factor * A[col][j];
      }

      A[r][col] = 0;
    }
  }


  const solution = A.map((row) => row[n]);


  return { finalMatrix: A, solution };
}
