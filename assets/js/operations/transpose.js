function transposeMatrix(A) {
  return A[0].map((_, i) =>
    A.map(row => row[i])
  );
}
