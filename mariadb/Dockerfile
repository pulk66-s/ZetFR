FROM mariadb:latest

COPY . /database
WORKDIR /database

COPY ./init.sql /docker-entrypoint-initdb.d/
