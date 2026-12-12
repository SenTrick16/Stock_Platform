
require('dotenv').config();

const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

const http = require('http');
const express = require('express');
const { Server } = require('socket.io');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');

const {HoldingsModel}=require('./model/HoldingsModel');
const {OrdersModel}=require('./model/OrdersModel');
const {PositionsModel}=require('./model/PositionsModel');

const authRoutes = require('./routes/authRoutes');
const authMiddleware = require('./middleware/auth');
const YahooFinance = require('yahoo-finance2').default;
const yahooFinance = new YahooFinance({ suppressNotices: ['yahooSurvey'] });

const PORT=process.env.port || 3002;
const uri=process.env.MONGO_URL;


const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

app.use(cors());
app.use(bodyParser.json());

// Auth routes
app.use('/auth', authRoutes);

let latestPrices = {};

// app.get('/addHoldings', async(req,res)=>{
//     let tempHoldings =  [
//     {
//         name: "BHARTIARTL",
//         qty: 2,
//         avg: 538.05,
//         price: 541.15,
//         net: "+0.58%",
//         day: "+2.99%",
//     },
//     {
//         name: "HDFCBANK",
//         qty: 2,
//         avg: 1383.4,
//         price: 1522.35,
//         net: "+10.04%",
//         day: "+0.11%",
//     },
//     {
//         name: "HINDUNILVR",
//         qty: 1,
//         avg: 2335.85,
//         price: 2417.4,
//         net: "+3.49%",
//         day: "+0.21%",
//     },
//     {
//         name: "INFY",
//         qty: 1,
//         avg: 1350.5,
//         price: 1555.45,
//         net: "+15.18%",
//         day: "-1.60%",
//         isLoss: true,
//     },
//     {
//         name: "ITC",
//         qty: 5,
//         avg: 202.0,
//         price: 207.9,
//         net: "+2.92%",
//         day: "+0.80%",
//     },
//     {
//         name: "KPITTECH",
//         qty: 5,
//         avg: 250.3,
//         price: 266.45,
//         net: "+6.45%",
//         day: "+3.54%",
//     },
//     {
//         name: "M&M",
//         qty: 2,
//         avg: 809.9,
//         price: 779.8,
//         net: "-3.72%",
//         day: "-0.01%",
//         isLoss: true,
//     },
//     {
//         name: "RELIANCE",
//         qty: 1,
//         avg: 2193.7,
//         price: 2112.4,
//         net: "-3.71%",
//         day: "+1.44%",
//     },
//     {
//         name: "SBIN",
//         qty: 4,
//         avg: 324.35,
//         price: 430.2,
//         net: "+32.63%",
//         day: "-0.34%",
//         isLoss: true,
//     },
//     {
//         name: "SGBMAY29",
//         qty: 2,
//         avg: 4727.0,
//         price: 4719.0,
//         net: "-0.17%",
//         day: "+0.15%",
//     },
//     {
//         name: "TATAPOWER",
//         qty: 5,
//         avg: 104.2,
//         price: 124.15,
//         net: "+19.15%",
//         day: "-0.24%",
//         isLoss: true,
//     },
//     {
//         name: "TCS",
//         qty: 1,
//         avg: 3041.7,
//         price: 3194.8,
//         net: "+5.03%",
//         day: "-0.25%",
//         isLoss: true,
//     },
//     {
//         name: "WIPRO",
//         qty: 4,
//         avg: 489.3,
//         price: 577.75,
//         net: "+18.08%",
//         day: "+0.32%",
//     },
// ];

// tempHoldings.forEach((item )=>{
//     let newHolding = new HoldingsModel({
//         name:item.name,
//         qty:item.qty,
//         avg:item.avg,
//         price:item.price,
//         net:item.net,
//         day:item.day,
//     });

//     newHolding.save();

// });
// res.send("Done!");

// });

// app.get('/addPositions', async(req,res)=>{
//     let tempPositions =  [
//   {
//     product: "CNC",
//     name: "EVEREADY",
//     qty: 2,
//     avg: 316.27,
//     price: 312.35,
//     net: "+0.58%",
//     day: "-1.24%",
//     isLoss: true,
//   },
//   {
//     product: "CNC",
//     name: "JUBLFOOD",
//     qty: 1,
//     avg: 3124.75,
//     price: 3082.65,
//     net: "+10.04%",
//     day: "-1.35%",
//     isLoss: true,
//   },
// ];

// tempPositions.forEach((item )=>{
//     let newPosition = new PositionsModel({
//         product: item.product,
//         name: item.name,
//         qty: item.qty,
//         avg: item.avg,
//         price: item.price,
//         net: item.net,
//         day: item.day,
//         isLoss: item.isLoss,
//     });

//     newPosition.save();

// });
// res.send("Done!");

// });

app.get("/allHoldings", authMiddleware, async (req, res) => {
  let allHoldings = await HoldingsModel.find({});
  res.json(allHoldings);
});

app.get("/portfolio/history", authMiddleware, async (req, res) => {
  try {
    const holdings = await HoldingsModel.find({}).lean();

    const currentTotal = holdings.reduce((sum, s) => {
      const qty = Number(s.qty) || 0;
      const livePrice = latestPrices[s.name]?.price;
      const price = livePrice != null ? Number(livePrice) : Number(s.price) || 0;
      return sum + qty * price;
    }, 0);

    const investedTotal = holdings.reduce((sum, s) => {
      return sum + (Number(s.qty) || 0) * (Number(s.avg) || 0);
    }, 0);

    const days = 30;
    const today = new Date();
    const startVal = investedTotal > 0 ? investedTotal : currentTotal * 0.96;
    const history = [];

    for (let i = days - 1; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);

      const fullDate = d.toISOString().slice(0, 10);
      const date = d.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      });

      let value;
      if (i === 0) {
        value = currentTotal;
      } else {
        // Smooth trend from startVal to currentTotal with deterministic daily wave
        const progress = (days - 1 - i) / (days - 1);
        const trend = startVal + (currentTotal - startVal) * progress;
        const seed = fullDate
          .split("")
          .reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
        const wave = Math.sin(seed * 0.7 + i * 0.9) * 0.014 + Math.cos(i * 0.45) * 0.008;
        value = Math.max(0, trend * (1 + wave));
      }

      history.push({
        date,
        fullDate,
        value: Number(value.toFixed(2)),
      });
    }

    res.json(history);
  } catch (err) {
    console.error("Portfolio history error:", err);
    res.status(500).json({ message: "Failed to compute portfolio history" });
  }
});

app.get("/allPositions", authMiddleware, async (req, res) => {
  let allPositions = await PositionsModel.find({});
  res.json(allPositions);
});
app.get("/allOrders", authMiddleware, async (req, res) => {
  let allOrders = await OrdersModel.find({});
  res.json(allOrders);
});

app.post("/newOrder", authMiddleware, async (req, res) => {
  let newOrder = new OrdersModel({
    name: req.body.name,
    qty: req.body.qty,
    price: req.body.price,
    mode: req.body.mode,
  });
  await newOrder.save();
  res.send("Order placed successfully!");
});

const WATCHLIST_SYMBOLS = [
  "INFY",
  "ONGC",
  "TCS",
  "KPITTECH",
  "QUICKHEAL",
  "WIPRO",
  "M&M",
  "RELIANCE",
  "HUL",
];

// Shared helper to fetch a single NSE/BSE quote (with v8 chart fallback for cloud hosts)
async function fetchStockQuote(symbol) {
  const rawSymbol = String(symbol || "").trim().toUpperCase();
  if (!rawSymbol) return null;
  const ticker =
    rawSymbol.endsWith(".NS") || rawSymbol.endsWith(".BO")
      ? rawSymbol
      : `${rawSymbol}.NS`;

  try {
    const quote = await yahooFinance.quote(ticker);
    if (quote && quote.regularMarketPrice != null) {
      return {
        price: quote.regularMarketPrice,
        change: quote.regularMarketChangePercent,
      };
    }
  } catch (err) {
    console.warn(`yahooFinance.quote failed for ${ticker}, using chart fallback:`, err.message);
  }

  // Fallback: Yahoo Finance v8 chart endpoint (does not require cookie/crumb)
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(
    ticker
  )}?range=1d&interval=1d`;
  const resp = await fetch(url, {
    headers: { "User-Agent": "Mozilla/5.0" },
  });
  if (!resp.ok) {
    throw new Error(`Yahoo chart HTTP ${resp.status} for ${ticker}`);
  }
  const json = await resp.json();
  const meta = json?.chart?.result?.[0]?.meta;
  if (!meta || meta.regularMarketPrice == null) return null;

  const prev = meta.chartPreviousClose ?? meta.previousClose;
  const change =
    prev && prev !== 0
      ? ((meta.regularMarketPrice - prev) / prev) * 100
      : null;

  return {
    price: meta.regularMarketPrice,
    change,
  };
}

app.get("/price/:symbol", async (req, res) => {
  try {
    const data = await fetchStockQuote(req.params.symbol);
    if (!data) {
      return res
        .status(404)
        .json({ message: `Quote not found for ${req.params.symbol}` });
    }
    res.json(data);
  } catch (err) {
    console.error(`Price fetch error for ${req.params.symbol}:`, err);
    res.status(500).json({
      message: "Failed to fetch stock price",
      detail: err.message,
    });
  }
});

async function broadcastPrices() {
  try {
    const holdings = await HoldingsModel.find({}, "name").lean();
    const symbols = [
      ...new Set([
        ...WATCHLIST_SYMBOLS,
        ...holdings.map((h) => h.name).filter(Boolean),
      ]),
    ];

    const entries = await Promise.all(
      symbols.map(async (symbol) => {
        try {
          const data = await fetchStockQuote(symbol);
          return data ? [symbol, data] : null;
        } catch {
          return null;
        }
      })
    );

    const priceMap = Object.fromEntries(entries.filter(Boolean));
    if (Object.keys(priceMap).length > 0) {
      latestPrices = { ...latestPrices, ...priceMap };
      io.emit("priceUpdate", latestPrices);
    }
  } catch (err) {
    console.error("WebSocket price broadcast error:", err);
  }
}

io.on("connection", (socket) => {
  if (Object.keys(latestPrices).length > 0) {
    socket.emit("priceUpdate", latestPrices);
  } else {
    broadcastPrices();
  }
});

mongoose.connect(uri)
.then(() => {
    console.log("MongoDB Connected Successfully!");

    // Start periodic WebSocket price broadcast every 15 seconds
    broadcastPrices();
    setInterval(() => {
      if (io.engine.clientsCount > 0) {
        broadcastPrices();
      }
    }, 15000);

    server.listen(PORT, () => {
        console.log(`App started on port ${PORT}`);
    });
})
.catch((err) => {
    console.log("MongoDB Connection Error:", err);
});
