FROM node:22-alpine AS builder
WORKDIR /app

COPY package.json yarn.lock ./

RUN yarn install --legacy-peer-deps

COPY . .

RUN yarn run build

EXPOSE 3000

CMD ["yarn", "start"]