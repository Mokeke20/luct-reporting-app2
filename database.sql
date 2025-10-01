 CREATE USER 'luct'@'localhost' IDENTIFIED BY '1234';
CREATE DATABASE luct_db;
GRANT ALL PRIVILEGES ON luct_db.* TO 'luct'@'localhost';
FLUSH PRIVILEGES;
USE luct_db;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('lecturer','prl','pl','student') NOT NULL
);

INSERT INTO users (email,password,role) VALUES
('lecturer@luct.com', '$2b$10$KtFB8yMXpXfO7Wi3y6qRZOdqb3nT7KjhH4X8ZMJufbSQqY.3cIfFW', 'lecturer'),
('prl@luct.com', '$2b$10$KtFB8yMXpXfO7Wi3y6qRZOdqb3nT7KjhH4X8ZMJufbSQqY.3cIfFW', 'prl'),
('pl@luct.com', '$2b$10$KtFB8yMXpXfO7Wi3y6qRZOdqb3nT7KjhH4X8ZMJufbSQqY.3cIfFW', 'pl'),
('student@luct.com', '$2b$10$KtFB8yMXpXfO7Wi3y6qRZOdqb3nT7KjhH4X8ZMJufbSQqY.3cIfFW', 'student');