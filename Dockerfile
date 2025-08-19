FROM node:20.12 AS base
RUN npm install -g pnpm
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN pnpm install

FROM base AS build
WORKDIR /app
COPY . .
RUN pnpm build
RUN pnpm prune --prod

FROM node:20.12-alpine
WORKDIR /app
RUN npm i -g prisma   
COPY --from=build /app/dist ./dist
COPY --from=build /app/prisma ./prisma
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/package.json ./package.json

RUN prisma generate

EXPOSE 3333
CMD ["npm", "start"]
