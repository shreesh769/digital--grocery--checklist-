FROM php:8.3-apache
COPY . /var/www/html/
RUN a2enmod headers && chown -R www-data:www-data /var/www/html
EXPOSE 10000
CMD ["bash", "-c", "PORT=${PORT:-10000}; sed -ri \"s/^Listen .*/Listen ${PORT}/\" /etc/apache2/ports.conf; sed -ri \"s/<VirtualHost \\*:.*>/<VirtualHost *:${PORT}>/\" /etc/apache2/sites-available/000-default.conf; exec apache2-foreground"]
