FROM node:22-alpine AS build

ARG VITE_LOCAL_STORAGE_ENCRYPTION_KEY
ENV VITE_LOCAL_STORAGE_ENCRYPTION_KEY=$VITE_LOCAL_STORAGE_ENCRYPTION_KEY
RUN apk update && apk add --no-cache git

WORKDIR /app

COPY . .
RUN yarn install --ignore-scripts --frozen-lockfile


RUN yarn build

FROM nginx:1.27-alpine

WORKDIR /usr/share/nginx/html

COPY --from=build /app/dist/spa /usr/share/nginx/html

COPY nginx/default.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
