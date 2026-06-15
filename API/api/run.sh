cd API\api
docker build -f Dockerfile.dev -t api-dev .
docker run --rm -p 8080:8080 -v "${PWD}/src:/app/src" api-dev