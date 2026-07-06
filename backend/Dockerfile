FROM php:8.4-cli AS builder

WORKDIR /var/www/html

COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

RUN apt-get update && apt-get install -y \
    git \
    unzip  zip libssl-dev pkg-config libzstd-dev 

COPY composer.json composer.lock ./
RUN composer install \
    --no-dev \
    --no-interaction \
    --no-progress \
    --no-scripts \
    --prefer-dist \
    --optimize-autoloader

COPY . .
RUN composer dump-autoload --optimize 

#FROM composer:2 AS builder
#
#WORKDIR /var/www/html
#
#COPY composer.json composer.lock* ./
#RUN composer install --no-interaction --no-progress --prefer-dist --no-scripts --optimize-autoloader
#
#COPY . .
#RUN composer dump-autoload --optimize

FROM php:8.4-fpm

WORKDIR /var/www/html

# COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

RUN apt-get update \
    && apt-get install -y --no-install-recommends \
        git \
        unzip \
        libicu-dev \
        libonig-dev \
        libzip-dev \
        libpng-dev \
        libjpeg-dev \
        libfreetype6-dev \
        default-mysql-client \
        nginx \
        supervisor \
        curl \
    && docker-php-ext-configure gd --with-freetype --with-jpeg \
    && docker-php-ext-install pdo_mysql gd zip bcmath intl \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/*

COPY --from=builder /var/www/html/vendor /var/www/html/vendor
COPY --from=builder /var/www/html/composer.json /var/www/html/composer.json
COPY --from=builder /var/www/html/composer.lock /var/www/html/composer.lock
COPY . .

COPY docker/default.conf /etc/nginx/conf.d/default.conf
COPY docker/supervisord.conf /etc/supervisor/conf.d/supervisord.conf
# COPY docker/entrypoint.sh /usr/local/bin/entrypoint.sh

RUN mkdir -p /var/log/supervisor /var/run/php /var/run/nginx /var/www/html/storage/framework/cache/data /var/www/html/storage/framework/sessions /var/www/html/storage/framework/views /var/www/html/bootstrap/cache  && chown -R www-data:www-data /var/www/html

RUN rm -f /etc/nginx/sites-enabled/default

EXPOSE 80

# ENTRYPOINT ["/usr/local/bin/entrypoint.sh"]
CMD ["/usr/bin/supervisord", "-c", "/etc/supervisor/conf.d/supervisord.conf"]
