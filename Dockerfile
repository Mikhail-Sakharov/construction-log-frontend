# Этап 1: Сборка статики
FROM node:20-alpine AS build

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

# Объявляем сборочные аргументы Docker для Vite
ARG VITE_API_URL
ENV VITE_API_URL=$VITE_API_URL

# Собираем React-приложение через Vite
RUN npm run build

# Этап 2: Раздача статики через Nginx
FROM nginx:alpine

# Копируем скомпилированную статику из предыдущего этапа в папку Nginx
COPY --from=build /app/dist /usr/share/nginx/html

# Копируем наш кастомный конфиг Nginx
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
