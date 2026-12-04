from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import httpx

app = FastAPI(title="Base Pulse")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "Base Pulse Backend Running"}

async def fetch_all_stocks(client: httpx.AsyncClient):
    all_tokens = []
    page_token = None
    while True:
        params = {"page_size": 500}
        if page_token:
            params["page_token"] = page_token
        res = await client.get("https://api.coinbase.com/v1/tokenized-stocks", params=params)
        data = res.json()
        tokens = data.get("tokens", [])
        all_tokens.extend([t for t in tokens if t.get("total_supply", 0) > 0])
        page_token = data.get("next_page_token")
        if not page_token:
            break
    return all_tokens

@app.get("/stocks")
async def get_stocks():
    async with httpx.AsyncClient(timeout=40) as client:
        tokens = await fetch_all_stocks(client)

        price_map = {}
        addresses = [t["contract_address"] for t in tokens]
        for i in range(0, len(addresses), 30):
            batch = addresses[i:i+30]
            addr_str = ",".join(batch)
            try:
                dex_res = await client.get(f"https://api.dexscreener.com/tokens/v1/base/{addr_str}")
                if dex_res.status_code == 200:
                    pairs = dex_res.json()
                    if isinstance(pairs, list):
                        for pair in pairs:
                            base = pair.get("baseToken", {})
                            token_addr = base.get("address", "").lower()
                            if not token_addr:
                                continue
                            liq = pair.get("liquidity", {}).get("usd", 0) or 0
                            if token_addr not in price_map or liq > price_map[token_addr]["liquidity"]:
                                price_map[token_addr] = {
                                    "price": float(pair.get("priceUsd") or 0),
                                    "change24h": pair.get("priceChange", {}).get("h24", 0) or 0,
                                    "liquidity": liq,
                                    "volume24h": pair.get("volume", {}).get("h24", 0) or 0,
                                }
            except:
                pass

        for t in tokens:
            addr = t["contract_address"].lower()
            if addr in price_map:
                t.update(price_map[addr])

        return {"stocks": tokens, "count": len(tokens)}

@app.get("/news")
async def get_news():
    async with httpx.AsyncClient(timeout=20) as client:
        try:
            res = await client.get("https://min-api.cryptocompare.com/data/v2/news/?lang=EN&categories=Blockchain,Exchange")
            data = res.json()
            articles = data.get("Data", [])[:15]
            news = []
            for a in articles:
                text = (a.get("title", "") + " " + a.get("body", "")).lower()
                if any(k in text for k in ["base", "coinbase", "tokenized", "ethereum", "l2"]):
                    news.append({
                        "title": a.get("title"),
                        "url": a.get("url"),
                        "source": a.get("source_info", {}).get("name", "CryptoCompare"),
                        "image": a.get("imageurl"),
                        "published": a.get("published_on"),
                    })
            if len(news) < 5:
                news = [{
                    "title": a.get("title"),
                    "url": a.get("url"),
                    "source": a.get("source_info", {}).get("name", "CryptoCompare"),
                    "image": a.get("imageurl"),
                    "published": a.get("published_on"),
                } for a in articles[:10]]
            return {"news": news}
        except Exception as e:
            return {"news": [], "error": str(e)}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)