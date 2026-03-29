# Matriz Calc

Calculadora de matrizes online, sem dependências externas. Suporta as operações mais comuns de álgebra linear diretamente no navegador.

**[→ Acesse aqui](https://ultimatestrength.github.io/matriz-calc/)**

---

## Operações suportadas

- **Adição** e **Subtração** — entre duas matrizes de mesma dimensão
- **Multiplicação** — entre duas matrizes compatíveis (colunas de A = linhas de B)
- **Transposta** — inverte linhas e colunas da Matriz A
- **Escalonamento de Gauss** — reduz a Matriz A à forma escalonada (eliminação gaussiana)

## Como usar

1. Selecione a operação no menu suspenso
2. Defina as dimensões de cada matriz (linhas × colunas)
3. Preencha os valores nas células geradas
4. Clique em **Calcular** para ver o resultado

> Para operações unárias (Transposta, Escalonamento), apenas a Matriz A é utilizada.

## Tecnologias

- HTML, CSS e JavaScript puro (sem frameworks ou bibliotecas)
- Deploy via GitHub Pages

## Estrutura
```
matriz-calc/
├── index.html
└── assets/
    ├── css/
    │   └── style.css
    └── js/
        ├── main.js
        ├── matrixBuilder.js
        ├── utils.js
        └── operations/
            ├── add.js
            ├── sub.js
            ├── mul.js
            ├── transpose.js
            └── gauss.js
```

## Contexto

Projeto pessoal para estudo de álgebra linear e prática de modularização em JavaScript. As operações são separadas em arquivos individuais dentro de `assets/js/operations/`.
