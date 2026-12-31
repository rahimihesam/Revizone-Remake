CREATE DATABASE IF NOT EXISTS revizone_db
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE revizone_db;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    display_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,

    role ENUM(
        'user',
        'admin',
        'movie_critic',
        'series_critic',
        'game_critic'
    ) NOT NULL DEFAULT 'user',

    critic_status ENUM(
        'none',
        'pending',
        'approved',
        'rejected'
    ) NOT NULL DEFAULT 'none',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE admins (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_admins_userId
        FOREIGN KEY (user_id)
        REFERENCES users(id)
);

CREATE TABLE contents (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    image_url VARCHAR(500),
    release_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


CREATE TABLE movies (
    id INT PRIMARY KEY,
    duration INT UNSIGNED,
    director VARCHAR(255),
    studio VARCHAR(255),

    CONSTRAINT fk_movies_content
        FOREIGN KEY (id)
        REFERENCES contents(id)
        ON DELETE CASCADE
);

CREATE TABLE tv_series (
    id INT PRIMARY KEY,
    seasons_count INT UNSIGNED,
    creator VARCHAR(255),
    network VARCHAR(255),

    CONSTRAINT fk_tv_series_content
        FOREIGN KEY (id)
        REFERENCES contents(id)
        ON DELETE CASCADE
);

CREATE TABLE games (
    id INT PRIMARY KEY,
    platform VARCHAR(255),
    developer VARCHAR(255),
    publisher VARCHAR(255),

    CONSTRAINT fk_games_content
        FOREIGN KEY (id)
        REFERENCES contents(id)
        ON DELETE CASCADE
);
