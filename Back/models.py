from sqlalchemy.orm import relationship
from sqlalchemy import Column, Integer, String, Float, ForeignKey
from database import Base

class User(Base):
    __tablename__ ="users"
    id = Column(Integer, primary_key=True,index=True)
    email = Column(String(111),unique=True,index=True,nullable=False)
    username = Column(String(111), unique=True, index=True)
    hashed_password = Column(String(200),nullable=False)
    
class Product(Base):
    __tablename__ = "products"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    price = Column(Float, nullable=False)
    user_id = Column(Integer, ForeignKey("users.id"))




class Sale(Base):
    __tablename__ = "sales"
    id = Column(Integer, primary_key=True, index=True)
    product_id = Column(Integer, ForeignKey("products.id"))
    customer_name = Column(String(100), nullable=False)  # store name from form
    quantity = Column(Integer, default=1)
    total_price = Column(Float, nullable=False)
    user_id = Column(Integer, ForeignKey("users.id"))  # <-- add this


    # relationships
    product = relationship("Product")
