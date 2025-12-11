from pydantic import BaseModel
from typing import List


class LoginSchema(BaseModel):
    email:str
    password: str
    
class Token(BaseModel):
    access_token:str
    token_type:str
    
class ProductSchema(BaseModel):
    name:str
    price:float
    
    
class SaleItem(BaseModel):
    product_id: int
    quantity: int

class SaleSchema(BaseModel):
    customer_name: str
    items: List[SaleItem]