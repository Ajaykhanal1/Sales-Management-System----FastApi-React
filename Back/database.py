from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

SQLALCHEMY_DATABASE_URL = "mysql+pymysql://sales_user:password123@localhost:3306/sales_management"
engine = create_engine(SQLALCHEMY_DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False,autoflush=False,bind=engine)
Base = declarative_base()



# CREATE DATABASE sales_management;
# CREATE USER 'sales_user'@'localhost' IDENTIFIED BY 'password123';
# GRANT ALL PRIVILEGES ON sales_management.* TO 'sales_user'@'localhost';
# FLUSH PRIVILEGES;
