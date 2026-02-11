function cloneMatrix(matrix) {
  return matrix.map(row => [...row]);
}

function gaussianElimination(matrix) {
  let A = cloneMatrix(matrix);
  let steps = [];
  let rows = A.length;
  let cols = A[0].length;

  let pivotRow = 0;

  for (let col = 0; col < cols; col++) {
    if (pivotRow >= rows) break;

    // Encontrar linha com pivô ≠ 0
    let maxRow = pivotRow;
    while (maxRow < rows && A[maxRow][col] === 0) {
      maxRow++;
    }

    if (maxRow === rows) continue;

    // Troca de linhas
    if (maxRow !== pivotRow) {
      [A[pivotRow], A[maxRow]] = [A[maxRow], A[pivotRow]];
      steps.push(`L${pivotRow+1} ↔ L${maxRow+1}`);
    }

    // Tornar pivô = 1
    let pivot = A[pivotRow][col];
    if (pivot !== 1) {
      for (let j = 0; j < cols; j++) {
        A[pivotRow][j] /= pivot;
      }
      steps.push(`L${pivotRow+1} ← (1/${pivot})L${pivotRow+1}`);
    }

    // Zerar abaixo
    for (let r = pivotRow + 1; r < rows; r++) {
      let factor = A[r][col];
      if (factor !== 0) {
        for (let c = 0; c < cols; c++) {
          A[r][c] -= factor * A[pivotRow][c];
        }
        steps.push(`L${r+1} ← L${r+1} - (${factor})L${pivotRow+1}`);
      }
    }

    pivotRow++;
  }

  return { matrix: A, steps };
}