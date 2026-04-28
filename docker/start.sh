#!/bin/sh
set -e

echo "=== Démarrage du portfolio Laravel ==="
echo "APP_ENV=${APP_ENV}"
echo "APP_URL=${APP_URL}"

cd /var/www/html

# Vérifier APP_KEY
if [ -z "$APP_KEY" ]; then
    echo "⚠️  APP_KEY manquant ! Génération en cours..."
    php artisan key:generate --force
else
    echo "✅ APP_KEY détecté"
fi

# Permissions
echo "Permissions storage..."
chown -R www-data:www-data storage bootstrap/cache database
chmod -R 775 storage bootstrap/cache
chmod 664 database/database.sqlite 2>/dev/null || true

# Cache production
echo "Optimisation Laravel..."
php artisan config:clear
php artisan config:cache
php artisan route:cache
php artisan view:cache

# Migrations
echo "Migrations base de données..."
php artisan migrate --force

# Seeder (ne plante pas si déjà fait)
echo "Seeding..."
php artisan db:seed --force 2>/dev/null || echo "Seeder ignoré"

echo "=== Lancement Nginx + PHP-FPM ==="
exec supervisord -c /etc/supervisord.conf
