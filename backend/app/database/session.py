from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession
from sqlalchemy.orm import sessionmaker
from app.core.config import settings

# FIX: Dynamic dialect replacement for Neon.tech compatibility
db_url = settings.DATABASE_URL.replace("postgres://", "postgresql+asyncpg://")
engine = create_async_engine(db_url, pool_pre_ping=True)
AsyncSessionLocal = sessionmaker(engine, class_=AsyncSession)

async def get_db():
    async with AsyncSessionLocal() as session:
        yield session
