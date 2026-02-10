function createMatrix(container, rows, cols) {
  container.innerHTML = "";
  container.className = "matrix";
  container.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;

  for (let i = 0; i < rows * cols; i++) {
    const input = document.createElement("input");
    input.type = "number";
    input.value = 0;
    container.appendChild(input);
  }
}

function readMatrix(container, rows, cols) {
  const inputs = [...container.querySelectorAll("input")];
  const matrix = [];

  for (let r = 0; r < rows; r++) {
    matrix.push(
      inputs.slice(r * cols, (r + 1) * cols)
        .map(i => Number(i.value))
    );
  }

  return matrix;
}
