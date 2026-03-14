import os
from dotenv import load_dotenv

load_dotenv()

class Settings:
    DATABASE_URL = os.getenv("DATABASE_URL")
    ALCHEMY_RPC_URL = os.getenv("ALCHEMY_RPC_URL")
    SETTLEMENT_CONTRACT = os.getenv("SETTLEMENT_CONTRACT")

settings = Settings()
