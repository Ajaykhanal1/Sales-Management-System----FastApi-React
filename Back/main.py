from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
from database import SessionLocal, engine, Base
import models,schemas, utils
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordBearer
from schemas import SaleSchema
from schemas import LoginSchema, ProductSchema, SaleSchema



# oauth2_schema = OAuth2PasswordBearer(tokenUrl="token")
from fastapi.security import HTTPBearer

oauth2_schema = HTTPBearer()

Base.metadata.create_all(bind=engine)

app= FastAPI()

origins = [
    "http://localhost:5173",    # React port
]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,        # Allowed frontend URLs
    allow_credentials=True,
    allow_methods=["*"],          # Allow all HTTP methods
    allow_headers=["*"],          # Allow all headers
)

def get_db():
    db=SessionLocal()
    try:
        yield db
    finally:
        db.close()
        
@app.post("/login")
def login(data: schemas.LoginSchema, db: Session = Depends(get_db)):
    try:
        user = db.query(models.User).filter(models.User.email == data.email).first()
        if not user:
            return {"success": False, "message": "User not found"}

        if not utils.verify_password(data.password, user.hashed_password):
            return {"success": False, "message": "Incorrect password"}

        token = utils.create_access_token({"user_id": user.id, "email": user.email})
        return {"success": True, "token": token}
    except Exception as e:
        print("Login Error:", e)
        raise HTTPException(status_code=500, detail=str(e))
    
@app.post("/register")
def register(data:schemas.LoginSchema,db :Session = Depends(get_db)):
    try:
        existing_user = db.query(models.User).filter(models.User.email== data.email).first()
        if existing_user:
            return {"success":False,"message":"User already exists"}
    
        hashed_password = utils.hash_password(data.password)
        user = models.User(email=data.email,username=data.email.split("@")[0], hashed_password=hashed_password)
        db.add(user)
        db.commit()
        db.refresh(user)
    
        return {"success":True,"message":"User registered successfully"}
    except Exception as e :
        print("Register Error:",e)
        raise HTTPException(status_code=500, detail=str(e))
    


# def get_current_user(token:str = Depends(oauth2_schema)):
#     user_data = utils.decode_access_token(token)
#     if not user_data:
#         raise HTTPException(status_code=401,detail="Invalid or expired token")
#     return user_data
def get_current_user(token: str = Depends(oauth2_schema)):
    token = token.credentials  # Extract "Bearer <token>" actual value
    user_data = utils.decode_access_token(token)
    if not user_data:
        raise HTTPException(status_code=401, detail="Invalid or expired token")
    return user_data


@app.get("/dashboard")
def dashboard_data(
    db: Session = Depends(get_db),
    current_user = Depends(get_current_user)
):
    total_products = db.query(models.Product).count()
    total_customers = db.query(models.User).count()
    total_sales = 0  # calculate if you have an Order table

    return {
        "user": current_user,
        "total_products": total_products,
        "total_customers": total_customers,
        "total_sales": total_sales
    }



# Proctected route: only logged-in users can add products
@app.post("/products")
def add_product(data:schemas.ProductSchema, db:Session = Depends(get_db), current_user: models.User=Depends(get_current_user)):
    product = models.Product(
        name=data.name,
        price= data.price,
        user_id=current_user["user_id"]
    )
    db.add(product)
    db.commit()
    db.refresh(product)
    return {"success":True,"product":{"id":product.id,"name":product.name,"price":product.price}}


@app.get("/products")
def get_products(db: Session = Depends(get_db), current_user: dict = Depends(get_current_user)):
    products = db.query(models.Product).filter(models.Product.user_id == current_user["user_id"]).all()
    return [{"id": p.id, "name": p.name, "price": p.price} for p in products]


@app.get("/sales")
def get_sales(db: Session = Depends(get_db), current_user=Depends(get_current_user)):
    sales = db.query(models.Sale).filter(models.Sale.user_id == current_user["user_id"]).all()
    return [
        {
            "id": s.id,
            "product_name": s.product.name,
            "customer_name": s.customer_name,
            "quantity": s.quantity,
            "total_price": s.total_price
        } for s in sales
    ]
  
@app.post("/sales")
def create_sale(data: SaleSchema, db: Session = Depends(get_db), current_user=Depends(get_current_user)):
    if not data.items:
        raise HTTPException(status_code=422, detail="Sale must have at least one item")
    
    sale_records = []

    for item in data.items:
        product = db.query(models.Product).filter(models.Product.id == item.product_id).first()
        if not product:
            raise HTTPException(status_code=404, detail=f"Product ID {item.product_id} not found")

        sale = models.Sale(
            product_id=product.id,
            customer_name=data.customer_name,
            quantity=item.quantity,
            total_price=product.price * item.quantity,
            user_id=current_user["user_id"]  # track who added this sale
        )
        db.add(sale)
        db.commit()
        db.refresh(sale)

        sale_records.append({
            "id": sale.id,
            "product_name": product.name,
            "quantity": sale.quantity,
            "total_price": sale.total_price,
            "customer_name": sale.customer_name
        })

    return {"success": True, "sales": sale_records}
