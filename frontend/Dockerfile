FROM node:22-alpine AS build

WORKDIR /app
ARG NUXT_PUBLIC_API_BASE_URL
ARG NUXT_PUBLIC_API_URL
ENV NUXT_PUBLIC_API_BASE_URL=$NUXT_PUBLIC_API_BASE_URL
ENV NUXT_PUBLIC_API_URL=$NUXT_PUBLIC_API_URL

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

