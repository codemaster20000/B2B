FROM node:22-alpine

WORKDIR /app

COPY package.json tsconfig.json ./
COPY src ./src
COPY tests ./tests
COPY docs ./docs

RUN npm install --ignore-scripts || true

CMD ["sh", "-c", "node -e 'console.log(\"Container scaffold ready\")'"]
