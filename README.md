# Atividade de Revisão - PWF

Resolução das 30 questões de JavaScript e DOM.

---

### Questão 1
* `typeof nome` -> `"string"`
* `typeof idade` -> `"number"`
* `typeof media` -> `"number"`
* `typeof aprovado` -> `"boolean"`
* `typeof cidade` -> `"undefined"`

### Questão 2
* `"7" + 2` -> `"72"` (string)
* `Number("7") + 2` -> `9` (number)
* `parseInt("7.5")` -> `7` (number)
* `Number("7.5")` -> `7.5` (number)
* `Number("75")` -> `75` (number)
* `typeof NaN` -> `"number"` (string)

### Questão 3
* **a)** Aparece `"Não aprovado"`. A comparação `7 > 7` é falsa e `80 >= 75` é verdadeira. Com `&&`, as duas precisam ser verdadeiras.
* **b)** Trocar `>` por `>=` (`media >= 7`).
* **c)** `"Não aprovado"`, porque a frequência 70 é menor que 75.

### Questão 4
* Média 8 e Frequência 90: Condição A = `true` | Condição B = `true`
* Média 8 e Frequência 60: Condição A = `false` | Condição B = `true`
* Média 5 e Frequência 90: Condição A = `false` | Condição B = `true`
* Média 5 e Frequência 60: Condição A = `false` | Condição B = `false`
* **Explicação:** Com média 5 e frequência 90, só a frequência atende ao critério. O `&&` exige as duas verdadeiras (dá `false`), já o `||` aceita apenas uma (dá `true`).

### Questão 5
* **Passo 1 (`i = i + 1`):** Valores de i: `1, 2, 3, 4` | Repetições: `4` | Soma final: `10`
* **Passo 2 (`i = i + 2`):** Valores de i: `1, 3` | Repetições: `2` | Soma final: `4`

### Questão 6
* **a)** `4, 3, 2, 1`
* **b)** `4` vezes
* **c)** `0`
* **d)** A condição `0 > 0` já começa falsa e o bloco não roda nenhuma vez.

### Questão 7
O código original entra em loop infinito porque o `contador` fica sempre valendo `1`.
```javascript
let contador = 1;
while (contador <= 3) {
  console.log(contador);
  contador = contador + 1;
}
```

### Questão 8
* **a)** `3, 4 e 5`
* **b)** `12`
* **c)** Mudando para `if (i < 3)`, soma `1` e `2`, dando `3`.

### Questão 9
* **a)** `12`
* **b)** `largura` recebe `4` e `altura` recebe `3`
* **c)** `calcularArea(5, 2)`
* **d)** Devolve o resultado do cálculo para quem chamou a função.

### Questão 10
* Lacunas: `click`, `value` e `innerText`.
* Explicação: Valores de inputs vêm como texto, então `"8" + "12"` vira `"812"`. Para somar como número:
```javascript
let soma = Number(campo1.value) + Number(campo2.value);
```

### Questão 11
* `7 == 7` -> `true`
* `7 != 7` -> `false`
* `5 < 7` -> `true`
* `5 >= 7` -> `false`
* `7 <= 7` -> `true`
* `"7" == 7` -> `true`

### Questão 12
* **a)** `true`
* **b)** `"Acesso permitido"`
* **c)** `"Acesso bloqueado"`

### Questão 13
* **a)** `"Zero"`
* **b)** `"Negativo"`
* **c)** `"Positivo"`

### Questão 14
* **a)** `"Recuperação"`
* **b)** `"Aprovado"`
* **c)** `"Reprovado"`

### Questão 15
* **a)** `"Dentro do intervalo"`
* **b)** `"Dentro do intervalo"`
* **c)** `"Dentro do intervalo"`
* **d)** `"Fora do intervalo"`

### Questão 16
* **a)** `"Frete grátis"`
* **b)** `"Frete grátis"`
* **c)** `"Frete pago"`

### Questão 17
* **a)** Trocar `=` por `==`:
```javascript
let nota = 5;
if (nota == 7) {
  console.log("Nota igual a 7");
} else {
  console.log("Nota diferente de 7");
}
```
* **b)** Para 5 exibe `"Nota diferente de 7"`. Para 7 exibe `"Nota igual a 7"`.

### Questão 18
* **a)** `"Par"`
* **b)** `"Ímpar"`
* **c)** `1`

### Questão 19
```javascript
for (let i = 1; i <= 5; i = i + 1) {
  console.log(i);
}
```

### Questão 20
```javascript
for (let i = 5; i >= 1; i = i - 1) {
  console.log(i);
}
```

### Questão 21
* **a)** `3, 6, 9, 12`
* **b)** `4` vezes

### Questão 22
* **Versão A (`i < 4`):** exibe `1, 2, 3` (3 repetições)
* **Versão B (`i <= 4`):** exibe `1, 2, 3, 4` (4 repetições)

### Questão 23
```javascript
let soma = 0;
for (let i = 1; i <= 6; i = i + 1) {
  soma = soma + i;
}
console.log(soma);
```

### Questão 24
* **a)** `2, 4, 6, 8, 10`
* **b)** `5`
* **c)** `10` vezes

### Questão 25
* **a)** `5, 6, 7, 8`
* **b)** `26`
* **c)** `10`

### Questão 26
* **a)** `2, 4, 6, 8`
* **b)** `4` vezes
* **c)** `10`

### Questão 27
* **a)** `10`
* **b)** `5`
* **c)** O código entraria em loop infinito com `i` valendo `1`.

### Questão 28
```javascript
let saldo = 0;
let depositos = 0;

while (saldo < 100) {
  saldo = saldo + 30;
  depositos = depositos + 1;
  console.log(saldo);
}

console.log("Depósitos: " + depositos);
console.log("Saldo final: " + saldo);
```

### Questão 29
* **a)** Nenhum número é exibido e o contador continua valendo `10`.
* **b)** Exibe `3` e `4`, e o contador termina em `5`.

### Questão 30
Código implementado nos arquivos `index.html` e `scripts.js` deste repositório.
