FROM node:22-alpine AS build

WORKDIR /app

COPY package.json yarn.lock* .npmrc ./
RUN yarn install --ignore-scripts --frozen-lockfile

COPY . .
RUN yarn build

FROM node:22-alpine

WORKDIR /app

COPY --from=build /app/.output /app/.output
#COPY --from=build /app/node_modules /app/node_modules

EXPOSE 3000

CMD ["node", ".output/server/index.mjs"]

