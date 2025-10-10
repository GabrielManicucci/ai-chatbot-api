# AI-chatbot-api - Teste Técnico

#### API de chatbot com IA feita com princípios SOLID e arquitetura limpa para atendimento personalizado a pizzarias.

## Principais Funcionalidades da Aplicação

- Simular um chatbot de atendimento com IA para pizzarias.
- Avaliar a performance e o comportamento do assistente virtual com foco na conversão de vendas e fidelidade ao cardápio
  <br></br>

## Tecnologias Utilizadas

- **Node.js:** Ambiente de execução do JavaScript no servidor.
- **TypeScript:** Superset do JavaScript que adiciona tipagem estática.
- **Fastify:** Framework web focado em performance e baixo overhead.
- **Prisma:** ORM para Node.js e TypeScript, utilizado para a comunicação com o banco de dados (PostgreSQL).
- **Zod:** Biblioteca para validação de esquemas e tipos.
- **Docker:** Utilizado para criar um ambiente de desenvolvimento com PostgreSQL.
- **TSX:** Executa arquivos TypeScript diretamente sem a necessidade de compilação prévia em desenvolvimento.
  <br></br>

## Tecnologia Utilizada para integrar modelos de LLM (IA) ao chatbot

- **Genkit:** Framework de IA open source para construir apps fullstack criado pelo google https://genkit.dev

```js
import { genkit } from "genkit";
import { googleAI } from "@genkit-ai/google-genai";

const ai = genkit({ plugins: [googleAI()] });

const { text } = await ai.generate({
  model: googleAI.model("gemini-2.5-flash"),
  prompt: "Why is Genkit awesome?",
});
```

## RFs (Requisitos funcionais)

- [✅] Deve ser possível iniciar uma conversa com o bot por uma interface
- [✅] Deve ser possível fazer perguntas e receber respostas
- [✅] O bot deverá saber guiar a conversa
- [✅] o bot deve conseguir fechar uma venda
- [✅] Deve ser possível ver o histórico da conversa
  <br></br>

## RNs (Regras de negócio)

- [✅] Foco deve ser o negócio do cliente (pizzaria), portanto não devem ser listados produtos fora de contexto, somente no cardápio
- [✅] IA/bot deve insistir de forma educada e estratégica a fim de levar o cliente a executar uma compra ou escolher um pedido, sem ser agressiva ou insistente
- [✅] Deve ser oferecido uma bebida caso o cliente não tenha pedido
- [✅] Deve ser oferecido uma sobremesa caso o cliente já tenha escolhido uma bebida
- [✅] Deve ser oferecido novamente os itens adicionais como bebidas ou sobremesas caso o cliente recuse a opção oferecida, como forma de oferecer diferentes opções
- [✅] Não deve ser oferecido nenhuma oferta como cupons, descontos, brindes…
- [✅] Cardápio deve ser seguido de forma estrita em todas as circunstâncias
  <br></br>

## RNFs (Requisitos não-funcionais)

- [✅] Os dados da aplicação precisam estar persistidos em um banco MySQL;
- [✅] Aplicação deve ser conteinerizada com docker
  <br></br>

## Rotas da aplicação

### `POST /conversation`

**Descrição:** Inicia uma nova sessão de conversa vazia e retorna o seu ID. Este é o primeiro endpoint a ser chamado para começar uma interação.

**Corpo da Requisição:** Vazio (`{}`).

**Resposta de Sucesso (`201 Created`):**

```json
{
  "id": "clw9t7b0j000008jp9a7g4f8c",
  "description": null,
  "createdAt": "2025-10-10T14:30:00.000Z",
  "updatedAt": "2025-10-10T14:30:00.000Z"
}
```

### `POST /message/:id`

**Descrição:** : Envia uma nova mensagem de um usuário para uma conversa existente e retorna a resposta gerada pela IA.

**Parâmetros de Rota:**

- conversationId (string): O ID da conversa, obtido na rota POST /conversation.
  </br></br>

**Corpo da Requisição:**

```json
{
  "question": "Quero pedir uma pizza",
  "role": "user"
}
```

**Resposta de Sucesso (`201 Created`):**

```json
{
  "modelMessage": "Olá! Seja muito bem-vindo(a) à Pizzaria Genial! Fico feliz que queira uma de nossas pizzas. Para começarmos, qual sabor você gostaria de pedir hoje?",
  "conversationId": "8c5f7f29-a1ea-4872-9ad4-9a1512dfcfbf"
}
```

### `POST /conversation/:id`

**Descrição:** : Recupera o histórico completo de uma conversa, incluindo todas as mensagens trocadas, ordenadas por data de criação, através do id da conversa enviado no parâmetro da requisição

**Parâmetros de Rota:**

- conversationId (string): O ID da conversa, obtido na rota POST /conversation.
  </br></br>

**Corpo da Requisição:**

```json
{
  "question": "Quero pedir uma pizza",
  "role": "user"
}
```

**Resposta de Sucesso (`200 OK`):**

```json
{
  "conversation": {
    "id": "8c5f7f29-a1ea-4872-9ad4-9a1512dfcfbf",
    "description": null,
    "createdAt": "2025-10-10T03:51:50.104Z",
    "updatedAt": "2025-10-10T03:51:50.104Z",
    "messages": [
      {
        "id": "d9e35cae-3e77-470b-9457-2d9e32ed032a",
        "role": "user",
        "content": "Quero pedir uma pizza",
        "conversationId": "8c5f7f29-a1ea-4872-9ad4-9a1512dfcfbf",
        "createdAt": "2025-10-10T03:53:07.656Z"
      },
      {
        "id": "26f8b7a9-e8f2-4aaf-8001-3b19c103a4d1",
        "role": "model",
        "content": "Olá! Seja muito bem-vindo(a) à Pizzaria Genial! Fico feliz que queira uma de nossas pizzas. Para começarmos, qual sabor você gostaria de pedir hoje?",
        "conversationId": "8c5f7f29-a1ea-4872-9ad4-9a1512dfcfbf",
        "createdAt": "2025-10-10T03:53:24.576Z"
      }
    ]
  }
}
```

## Problemas encontrados e como foram resolvidos

- Como fazer a IA responder as perguntas baseadas em um contexto e como fazer ela seguir as regras necessárias como do tipo "Não oferecer cupons ou descontos”
- Como estruturar os dados no banco de dados MySQL
  - Tabela "conversa" e tabela "message" ?
- Como mostrar o histórico da conversa
- Como fazer a IA conseguir responder as seguintes questões baseado no histórico da conversa anterior ?

### Soluções

- No cenário de uma conversa existem duas entidades que podem ser salves em um banco de dados

  - MENSAGEM - que pode ser a mensagem do user ou do chatbot
  - CONVERSA - entidade "conversa" com ID que será usado para fazer relacionamento com cada mensagem dessa conversa, dessa forma cada mensagem terá o id da conversa e será possível resgatar todas as mensagens daquela conversa, assim também seria possível criar um promp dinâmico com o histórico das mensagens anteriores a cada nova pergunta

- o IA precisa saber sobre o cardápio para responder as perguntas do user baseado em um prompt e contexto, então para fins de facilitar para o cliente pizzaria, o cardápio poderá ser atualizado em tempo real, então a escolha foi criar o cardápio através de tabelas no banco
  - Pizzas
  - Bebidas
  - Sobremesas

## Deploy da aplicação

#### Tanto server como banco de dados MySql foram feitos o deploy no railway - https://railway.com

- http server para teste no insomnia ou postman

```txt
https://ai-chatbot-api-production.up.railway.app
```
