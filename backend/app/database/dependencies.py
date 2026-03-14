from app.database.session import AsyncSessionLocal

async def get_db():
    db = AsyncSessionLocal()
    try:
        yield db
    except Exception:
        await db.rollback() # Fix for orphaned locks
        raise
    finally:
        await db.close()
