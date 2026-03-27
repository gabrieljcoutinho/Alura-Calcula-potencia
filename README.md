# 📌 Projeto: Função de Potência em JavaScript

## 📖 Descrição
Este projeto implementa uma função que calcula a potência de um número sem usar `Math.pow()` ou o operador `**`.

A lógica é baseada em multiplicação repetida usando um loop `for`.

---

## ⚙️ Como funciona

A função recebe dois parâmetros:

- `num` → número base  
- `pow` → expoente  

Ela multiplica o número por ele mesmo `pow` vezes.

---

## 💻 Código

```javascript
function calculaPotencia(num, pow) {
    let resultado = 1;

    for (let i = 0; i < pow; i++) {
        resultado = resultado * num;
    }

    return resultado;
}

console.log(calculaPotencia(4, 3));  // 64
console.log(calculaPotencia(5, 5));  // 3125
console.log(calculaPotencia(10, 10)); // 10000000000
