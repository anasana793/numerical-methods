// src/methods/cramer.js

function calculateDet(matrix) {
    let n = matrix.length;
    let A = matrix.map(row => [...row]);
    let det = 1;
    let swaps = 0;

    for (let i = 0; i < n; i++) {
        let maxRow = i;
        for (let k = i + 1; k < n; k++) {
            if (Math.abs(A[k][i]) > Math.abs(A[maxRow][i])) maxRow = k;
        }
        if (maxRow !== i) {
            [A[i], A[maxRow]] = [A[maxRow], A[i]];
            swaps++;
        }
        if (Math.abs(A[i][i]) < 1e-10) return 0;
        for (let k = i + 1; k < n; k++) {
            let factor = A[k][i] / A[i][i];
            for (let j = i; j < n; j++) { A[k][j] -= factor * A[i][j]; }
        }
        det *= A[i][i];
    }
    return swaps % 2 === 0 ? det : -det;
}

export function solveCramer(matrixString) {
    if (!matrixString) throw new Error('Please enter the matrix');


    const matrix = matrixString
        .trim()
        .split(";")
        .map(row => row.trim())
        .filter(row => row.length > 0)
        .map(row => row.split(",").map(v => Number(v.trim())));

    const n = matrix.length;
    if (matrix[0].length !== n + 1) {
        throw new Error(`Invalid dimensions. Expected ${n + 1} columns for ${n} equations.`);
    }

    const A = []; 
    const B = [];
    for (let i = 0; i < n; i++) {
        A[i] = matrix[i].slice(0, n);
        B[i] = matrix[i][n];
    }

    const detA = calculateDet(A);
    if (Math.abs(detA) < 1e-10) throw new Error('No unique solution (Determinant = 0)');

    let determinants = [];
    let X = [];

    for (let i = 0; i < n; i++) {
  
        let temp = A.map(row => [...row]);
        for (let j = 0; j < n; j++) {
            temp[j][i] = B[j];
        }
        const d_i = calculateDet(temp);
        determinants.push(d_i);
        X.push(d_i / detA);
    }

    return { 
        solution: X, 
        determinants: determinants, 
        detA: detA 
    };
}
