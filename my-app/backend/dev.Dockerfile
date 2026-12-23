FROM node:24

WORKDIR /usr/src/app

COPY package*.json ./
RUN npm ci

COPY . .

ENV PORT=3001
ENV NODE_ENV=development

CMD ["npm", "run", "dev"]
