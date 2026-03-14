from sqlalchemy import Column, String, BigInteger, JSON
from sqlalchemy.ext.declarative import declarative_base

Base = declarative_base()

class Intent(Base):
    __tablename__ = "intents"
    id = Column(String, primary_key=True)
    seller = Column(String)
    amount = Column(String) # Stringified to prevent BigInt overflow in JSON
    signature = Column(String)
