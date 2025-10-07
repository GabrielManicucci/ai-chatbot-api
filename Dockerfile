FROM node:lts-alpine3.17

WORKDIR /usr/src/app

COPY package.json pnpm-lock.yaml ./

RUN corepack enable pnpm

RUN pnpm install

COPY . .

CMD ["sh", "-c", "pnpm build && pnpm start:prod"]