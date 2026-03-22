# client/Dockerfile
FROM node:20-alpine AS build

WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build   # Vite builds to dist/

# --- runtime image ---
FROM nginx:1.27-alpine

COPY --from=build /app/dist /usr/share/nginx/html

# Expose the port Nginx uses
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
