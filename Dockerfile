# Stage 1: Compile SCSS to compressed CSS
FROM node:20-alpine AS builder
WORKDIR /app
RUN npm install -g sass
COPY scss ./scss
RUN mkdir -p css && sass scss/main.scss css/main.css --style=compressed --no-source-map

# Stage 2: Serve static portfolio via Nginx
FROM nginx:1.27-alpine
COPY --from=builder /app/css /usr/share/nginx/html/css
COPY index.html /usr/share/nginx/html/index.html
COPY js /usr/share/nginx/html/js

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
