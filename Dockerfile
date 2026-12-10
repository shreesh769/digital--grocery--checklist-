
FROM php:8.3-apache

# Install PHP extensions required by the application
RUN docker-php-ext-install pdo_mysql

# Copy application files into Apache web root
COPY . /var/www/html/

# Set permissions
RUN chown -R www-data:www-data /var/www/html

# Apache listens on port 80
EXPOSE 80

CMD ["apache2-foreground"]
