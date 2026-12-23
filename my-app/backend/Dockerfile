FROM node:24

WORKDIR /usr/src/app

COPY --chown=node:node package*.json ./
RUN npm ci --omit=dev

COPY --chown=node:node . .

ENV PORT=3001
ENV NODE_ENV=production

USER node

CMD ["npm", "start"]
