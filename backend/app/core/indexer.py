import asyncio
from web3 import Web3
from app.core.config import settings

async def start_indexer():
    w3 = Web3(Web3.HTTPProvider(settings.ALCHEMY_RPC_URL))
    while True:
        # Resolve Asynchronous Blocking: offload HTTP to worker threads
        latest_block = await asyncio.to_thread(w3.eth.get_block_number)
        print(f"Indexer synced to block: {latest_block}")
        await asyncio.sleep(2)
