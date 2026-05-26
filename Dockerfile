FROM node:22-alpine

WORKDIR /app

RUN npm install -g pnpm

COPY package.json pnpm-lock.yaml ./
COPY prisma ./prisma

RUN pnpm install 

COPY . .

RUN pnpm build

EXPOSE 3333
CMD ["sh", "-c", "pnpm run db:deploy && pnpm run db:seed && pnpm run start:prod"]