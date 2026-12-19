# POC TestCafe

# Automação E2E Utilizando o framework TestCafe

Esse é um repositório de automação de testes, desenvolvido para trabalhar com o framework TestCafe.

## Table of Contents

1. [Objetivo](#objetivo)
2. [Estrutura do projeto](#estrutura-do-projeto)
5. [Setup inicial](#setup-inicial)
6. [Executando Automação](#executando-automação)

## Objetivo

O objetivo desse projeto é criar uma automação do site https://www.saucedemo.com/, utilizando [TestCafe](https://testcafe.io/) como framework de testes em combinação com a linguagem de programação Javascript, com a finalidade de comparar com os frameworks de teste Playwright, Cypress e Selenium como complemento do que foi analisado no Trabalho de Conclusão de Curso da Especialização em Testes Ágeis da faculdade CESAR School.

## Estrutura do projeto

```
|--- commands
|--- fixtures
|--- pages
|--- tests
|--- utils
|--- package-lock.json
|--- package.json
|--- testcafe.config.js
```

## Executando os testes

### Setup inicial

1. Esse projeto necessita do node.js. Para instalar, execute `npm install node` ou faça o download pelo site [Node](https://nodejs.org/en/download/)
2. Execute o comando `npm install` para instalar as dependências

### Executando Automação

- Execute um dos comandos abaixo para executar os testes.
  Exemplos:
- Para executar todos os testes em formato headed, execute `npm test`
- Para executar todos os testes em formato headless, defina a variável de ambiente `HEADLESS=true` antes de executar `npm test`
  - Git Bash: `HEADLESS=true npm test`
  - PowerShell: `$env:HEADLESS="true"; npm test`
- Os screenshots das falhas são salvos em `reports/screenshots`
<p>
