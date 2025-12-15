FROM node:20

# Робоча директорія
WORKDIR /app

# Копіюємо package.json і package-lock.json
COPY package*.json ./

# Встановлюємо всі залежності, включно з dev
ENV NODE_ENV=development
RUN npm install

# Копіюємо весь код проєкту
COPY . .

# Генеруємо Prisma Client
RUN npx prisma generate

# Відкриваємо порт для API
EXPOSE 3000

# Запускаємо dev-режим
CMD ["npm", "run", "dev"]