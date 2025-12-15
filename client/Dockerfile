FROM node:20

# Робоча директорія
WORKDIR /app

# Копіюємо файли залежностей
COPY package*.json ./

# Встановлюємо всі залежності, включно з dev
ENV NODE_ENV=development
RUN npm install

# Копіюємо весь код
COPY . .

# Vite слухає порт 5173
EXPOSE 5173

# Запуск у dev-режимі (vite)
CMD ["npm", "run", "dev"]
