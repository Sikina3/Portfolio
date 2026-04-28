#!/bin/sh
set -e

echo "=== Démarrage du portfolio Laravel ==="

cd /var/www/html

# Vérifier que APP_KEY est défini
if [ -z "$APP_KEY" ]; then
    echo "Génération de APP_KEY..."
    php artisan key:generate --force
fi

# Cache de config/routes/views pour la production
echo "Optimisation Laravel..."
php artisan config:cache
php artisan route:cache
php artisan view:cache

# Migrations (--force requis en production)
echo "Migrations base de données..."
php artisan migrate --force

# Seeder admin si premier démarrage
php artisan db:seed --force 2>/dev/null || true

# Permissions finales
chown -R www-data:www-data storage bootstrap/cache
chmod -R 775 storage bootstrap/cache

echo "=== Lancement Nginx + PHP-FPM ==="
exec supervisord -c /etc/supervisord.conf
