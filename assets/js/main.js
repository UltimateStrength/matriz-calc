const operation = document.getElementById("operation");
const opSymbol = document.getElementById("opSymbol");

const aRows = document.getElementById("aRows");
const aCols = document.getElementById("aCols");
const bRows = document.getElementById("bRows");
const bCols = document.getElementById("bCols");

const matrixA = document.getElementById("matrixA");
const matrixB = document.getElementById("matrixB");

const resultEl = document.getElementById("result");

function updateMatrices() {
  createMatrix(matrixA, aRows.value, aCols.value);
  createMatrix(matrixB, bRows.value, bCols.value);
}

[aRows, aCols, bRows, bCols].forEach(i =>
  i.addEventListener("input", updateMatrices)
);

operation.addEventListener("change", () => {
  const map = {
    add: "+",
    sub: "-",
    mul: "×",
    trans: "ᵀ",
    gauss: "⇣"
  };
  opSymbol.textContent = map[operation.value];
});

document.getElementById("calc").addEventListener("click", () => {
  const A = readMatrix(matrixA, aRows.value, aCols.value);
  const B = readMatrix(matrixB, bRows.value, bCols.value);

  let result;

  try {
    switch (operation.value) {
      case "add":
        result = addMatrices(A, B);
        break;
      case "sub":
        result = subMatrices(A, B);
        break;
      case "mul":
        result = multiplyMatrices(A, B);
        break;
      case "trans":
        result = transposeMatrix(A);
        break;
      case "gauss":
      const resultGauss = gaussianElimination(A);
      result = resultGauss.matrix;
      resultEl.textContent =
        "Passos:\n" +
        resultGauss.steps.join("\n") +
        "\n\nResultado:\n" +
        formatMatrix(result);
      return;
    }

    resultEl.textContent = formatMatrix(result);
  } catch {
    resultEl.textContent = "Erro: dimensões incompatíveis.";
  }
});

operation.addEventListener("change", () => {

  if (operation.value === "gauss") {
    matrixB.style.display = "none";
    opSymbol.style.display = "none";
  } else {
    matrixB.style.display = "grid";
    opSymbol.style.display = "block";
  }

});

updateMatrices();


