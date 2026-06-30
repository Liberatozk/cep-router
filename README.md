# Roteiro – React Router DOM + ViaCEP

## Passo 1 – Instalar dependências adicionais

Na pasta do seu projeto React (criado com Vite, por exemplo), rode:

```bash
npm install react-router-dom
npm install react-bootstrap bootstrap
```

> O roteiro original pede só o react-router-dom, mas como o projeto também
> usa componentes do react-bootstrap (Button, Container, Form), é preciso
> instalar react-bootstrap e bootstrap também, caso ainda não estejam no projeto.

## Estrutura de arquivos criada

```
src/
├── main.jsx              # Configura o BrowserRouter (Passo 2)
├── App.jsx                # Define as rotas da aplicação (Passo 4)
├── pages/
│   ├── Busca.jsx           # Tela inicial com o formulário de busca (Passo 3)
│   └── Resultado.jsx       # Tela que exibe o endereço encontrado (Passo 3)
└── components/
    └── BuscaCep.jsx        # Componente de busca via API ViaCEP (não estava no PDF,
                             #  criado para o projeto funcionar de ponta a ponta)
```

## Como rodar

```bash
npm install
npm run dev
```

## Fluxo da aplicação

1. O usuário digita o CEP na tela inicial (`/`).
2. Ao clicar em "Buscar CEP", o componente `BuscaCep` consulta a API
   pública `https://viacep.com.br/ws/{cep}/json/`.
3. Se o CEP for válido, o endereço é enviado via `navigate('/resultado', { state: endereco })`
   para a tela de resultado.
4. A tela `/resultado` lê os dados recebidos com `useLocation()` e exibe
   rua, bairro, cidade e UF, com um botão para voltar à tela inicial.
