#!/bin/sh
set -e

cd /var/www/html

if [ ! -f /var/www/html/vendor/autoload.php ]; then
    echo "Composer dependencies missing; installing them now..."
    composer install --no-interaction --no-progress --prefer-dist --optimize-autoloader
fi

if [ -f /var/www/html/artisan ]; then
    php artisan config:clear >/dev/null 2>&1 || true
fi

chown -R www-data:www-data /var/www/html/storage /var/www/html/bootstrap/cache 2>/dev/null || true

exec "$@"
