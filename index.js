function calculaPotencia(num, pow) {
    let resultado = 1;

    for (let i = 0; i < pow; i++) {
        resultado = resultado * num;
    }

    return resultado;
}

console.log(calculaPotencia(4, 3)); // 64
console.log(calculaPotencia(5, 5)); // 125
console.log(calculaPotencia(10, 10)); // 125
