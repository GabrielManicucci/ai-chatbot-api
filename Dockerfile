FROM node:18-alpine
WORKDIR /app

RUN npm install -g pnpm

COPY package.json pnpm-lock.yaml ./
COPY prisma ./prisma
# Instala TODAS as dependências
RUN pnpm install --prod=false

COPY . .

# Roda o build
RUN pnpm build

EXPOSE 3333
CMD ["pnpm", "start:prod"]