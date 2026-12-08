# Calculadora gestacional e data provável do parto

Calcula as semanas de gravidez, o trimestre e a data provável do parto (DPP) pela data da última menstruação (DUM), usando a regra de Naegele (DUM + 280 dias).

**Usar agora:** https://lelebrr.github.io/calculadora-gestacional/

- Uma página HTML e um arquivo de 25 linhas (`calc.js`), sem dependências.
- Nada sai do navegador: sem cadastro, sem cookies, sem coleta de dados.
- Contas em UTC, para não errar um dia por causa de fuso ou horário de verão.

```js
calc('2026-03-02', '2026-06-08') // { weeks: 14, days: 0, dpp: '2026-12-07', remaining: 182, trimester: 2 }
```

Teste: `node test.js`

> A DPP é uma estimativa e não substitui o pré-natal. Se o ultrassom do 1º trimestre der outra data, vale a do ultrassom.

Mantido pela [Ubaby](https://www.ubaby.com.br/), o site e diário privado do bebê. A versão completa, com ultrassons e exames de cada fase, está na [calculadora gestacional da Ubaby](https://www.ubaby.com.br/ferramentas/calculadora-gestacional), e há um guia de [gravidez semana a semana](https://www.ubaby.com.br/gravidez).

Licença MIT.
