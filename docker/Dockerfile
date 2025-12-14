
FROM node:20-alpine


WORKDIR /app


COPY app/package*.json ./


RUN npm install --production


COPY app/index.js .


EXPOSE 3000


CMD ["npm", "start"]
