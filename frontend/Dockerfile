FROM node:22-alpine AS build

WORKDIR /app

COPY package.json yarn.lock* .npmrc ./
RUN yarn install --ignore-scripts --frozen-lockfile

COPY . .
RUN yarn build

FROM nginx:1.27-alpine

COPY --from=build /app/.output/public /usr/share/nginx/html
COPY nginx/default.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]

