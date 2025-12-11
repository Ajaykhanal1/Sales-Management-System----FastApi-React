CREATE DATABASE sales_management;
CREATE USER 'sales_user'@'localhost' IDENTIFIED BY 'password123';
GRANT ALL PRIVILEGES ON sales_management.* TO 'sales_user'@'localhost';
FLUSH PRIVILEGES;

DROP TABLE products;


USE sales_management;
SHOW TABLES;
select * from users;