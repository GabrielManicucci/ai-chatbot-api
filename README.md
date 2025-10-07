# AI-chatbot-api - Teste Técnico

API de chatbot com IA para atendimento personalizado a pizzarias.

## Principais Funcionalidades da Aplicação

- Simular um chatbot de atendimento com IA para pizzarias.
- Avaliar a performance e o comportamento do assistente virtual com foco na conversão de vendas e fidelidade ao cardápio

## Tecnologias Utilizadas

- **Node.js:** Ambiente de execução do JavaScript no servidor.
- **TypeScript:** Superset do JavaScript que adiciona tipagem estática.
- **Fastify:** Framework web focado em performance e baixo overhead.
- **Prisma:** ORM para Node.js e TypeScript, utilizado para a comunicação com o banco de dados (PostgreSQL).
- **Zod:** Biblioteca para validação de esquemas e tipos.
- **Vitest:** Framework de testes para projetos Vite (e Node.js).
- **Docker:** Utilizado para criar um ambiente de desenvolvimento com PostgreSQL.
- **TSX:** Executa arquivos TypeScript diretamente sem a necessidade de compilação prévia em desenvolvimento.
- **TSUP:** Bundler para bibliotecas TypeScript.

## RFs (Requisitos funcionais)

- [] Deve ser possível iniciar uma conversa com o bot por uma interface
- [] Deve ser possível fazer perguntas e receber respostas
- [] O bot deverá saber guiar a conversa
- [] o bot deve conseguir fechar uma venda
- [] Deve ser possível ver o histórico da conversa

## RNs (Regras de negócio)

- [] Foco deve ser o negócio do cliente (pizzaria), portanto não devem ser listados produtos fora de contexto, somente no cardápio
- [] IA/bot deve insistir de forma educada e estratégica a fim de levar o cliente a executar uma compra ou escolher um pedido, sem ser agressiva ou insistente
- [] Deve ser oferecido uma bebida caso o cliente não tenha pedido
- [] Deve ser oferecido uma sobremesa caso o cliente já tenha escolhido uma bebida
- [] Deve ser oferecido novamente os itens adicionais como bebidas ou sobremesas caso o cliente recuse a opção oferecida, como forma de oferecer diferentes opções
- [] Não deve ser oferecido nenhuma oferta como cupons, descontos, brindes…
- [] Cardápio deve ser seguido de forma estrita em todas as circunstâncias

## RNFs (Requisitos não-funcionais)

- [] Os dados da aplicação precisam estar persistidos em um banco MySQL;
- [] Aplicação deve ser conteinerizada com docker
