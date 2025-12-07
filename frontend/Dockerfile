# Usamos Node 20 en versión 'alpine' (muy ligera)
FROM node:20-alpine

# Directorio de trabajo
WORKDIR /app

# Copiamos el package.json primero
COPY package.json .

# Instalamos dependencias
RUN npm install

# Copiamos el resto del código fuente
COPY . .

# Exponemos el puerto por defecto de Vite
EXPOSE 5173

# Iniciamos en modo desarrollo exponiendo el host (--host es vital para Docker)
CMD ["npm", "run", "dev", "--", "--host"]