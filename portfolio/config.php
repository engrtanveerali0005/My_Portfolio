<?php
declare(strict_types=1);

// XAMPP defaults: MySQL user is root and the password is empty.
// If you set a MySQL password, change DB_PASS below.
const DB_HOST = '127.0.0.1';
const DB_NAME = 'my_portfolio';
const DB_USER = 'root';
const DB_PASS = '';

function database(): PDO
{
    static $connection = null;

    if ($connection instanceof PDO) {
        return $connection;
    }

    $connection = new PDO(
        'mysql:host=' . DB_HOST . ';dbname=' . DB_NAME . ';charset=utf8mb4',
        DB_USER,
        DB_PASS,
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false,
        ]
    );

    return $connection;
}
