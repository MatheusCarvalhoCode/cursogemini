# Estágio 1: Construir a aplicação React/Vite
FROM node:20-alpine AS compilar

WORKDIR /app

# Copia os arquivos de dependência e instala
COPY package*.json ./
RUN npm install

# Copia os fontes e gera o build de produção
COPY . .
RUN npm run build

# Estágio 2: Servir os arquivos estáticos com Nginx
FROM nginx:alpine

# Copia o build do estágio anterior para a pasta padrão do Nginx
COPY --from=compilar /app/dist /usr/share/nginx/html

# Expõe a porta padrão do Nginx
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
