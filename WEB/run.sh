cd WEB
docker build -f Dockerfile.dev -t web-dev .
docker run --rm -p 3000:3000 -v "${PWD}:/app" -v /app/node_modules web-dev