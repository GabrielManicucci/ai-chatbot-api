FROM node:slim

RUN apt-get update -y \
&& apt-get install -y openssl

WORKDIR /usr/src/app

COPY package.json pnpm-lock.yaml ./

COPY prisma ./

RUN corepack enable pnpm

RUN pnpm install

COPY . .

CMD ["sh", "-c", "pnpm db:deploy && pnpm build && pnpm start:prod"]
# CMD ["sh", "-c", "pnpm dev"]