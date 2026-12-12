import React, { useContext, useEffect, useState } from "react";

import {Tooltip, Grow} from "@mui/material";
import { watchlist as initialWatchlist } from "../data/data";

import {
  BarChartOutlined,
  KeyboardArrowDown,
  KeyboardArrowUp,
  MoreHoriz,
} from "@mui/icons-material";
import GeneralContext from "./GeneralContext";
import { DoughnutChart } from "./DoughnoutChart";
import { socket, mergeWatchlistPrices } from "../socket";

const WatchList = () => {
  const [stocks, setStocks] = useState(initialWatchlist);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const handlePriceUpdate = (priceMap) => {
      setStocks((prev) => mergeWatchlistPrices(prev, priceMap));
    };

    socket.on("priceUpdate", handlePriceUpdate);
    return () => {
      socket.off("priceUpdate", handlePriceUpdate);
    };
  }, []);

  const filtered = stocks.filter((s) =>
    s.name.toLowerCase().includes(query.toLowerCase())
  );

  const labels = stocks.map((subArray) => subArray["name"]);

  const data ={
    labels,
    datasets: [
      {
        label: "Price",
        data: stocks.map((stock) => stock.price),
        backgroundColor: [
          "rgba(255, 99, 132, 0.5)",
          "rgba(54, 162, 235, 0.5)",
          "rgba(255, 206, 86, 0.5)",
          "rgba(75, 192, 192, 0.5)",
          "rgba(153, 102, 255, 0.5)",
          "rgba(255, 159, 64, 0.5)",
        ],
        borderColor: [
          "rgba(255, 99, 132, 1)",
          "rgba(54, 162, 235, 1)",
          "rgba(255, 206, 86, 1)",
          "rgba(75, 192, 192, 1)",
          "rgba(153, 102, 255, 1)",
          "rgba(255, 159, 64, 1)",
        ],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="watchlist-container">
      <div className="search-container">
        <input
          type="text"
          name="search"
          id="search"
          placeholder="Search eg:infy, bse, nifty fut weekly, gold mcx"
          className="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <span className="counts"> {filtered.length} / 50</span>
      </div>

      <ul className="list">
        {filtered.map((stock, index) => {
          return(
          <WatchListItem stock={stock} key={index} />)
        })}
      </ul>

        <DoughnutChart data={data} />

    </div>
  );
};

export default WatchList;


const WatchListItem = ({stock}) => {
  const [showWatchlistActions, setShowWatchlistActions] = useState(false);

  const handleMouseEnter = () => {
    setShowWatchlistActions(true);
  };
  const handleMouseLeave = () => {
    setShowWatchlistActions(false);
  };

  return (
    <li onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      <div className="item">
        <p className={stock.isDone ? "done" : "up"}>{stock.name}</p>
        <div className="item-info">
          <span className="percent">{stock.percent}</span>
          {stock.isDown ? (
            <KeyboardArrowDown className="down" />
          ) : (
            <KeyboardArrowUp className="up" />
          )}
          <span className="price">{stock.price}</span>
        </div>
      </div>
      {showWatchlistActions && <WatchListActions uid={stock.name} />}
    </li>
  );
}

const WatchListActions = ({uid}) => {
  const { openBuyWindow, openSellWindow } = useContext(GeneralContext);

  return <span className='actions' style={{ display: "flex" }}>
    <span>
      <Tooltip
      title='Buy (B)' placement='top' arrow TransitionComponent={Grow}
      >
        <button className='buy' onClick={() => openBuyWindow(uid)}>Buy</button>
      </Tooltip>
      <Tooltip
      title='Sell (S)' placement='top' arrow TransitionComponent={Grow}
      >
        <button className='sell' onClick={() => openSellWindow(uid)}>Sell</button>
      </Tooltip>
      <Tooltip
      title='Analytics (A)' placement='top' arrow TransitionComponent={Grow}
      >
        <button className='action'>
        <BarChartOutlined className='icon'/> 
        </button>
        
      </Tooltip>
      <Tooltip
      title='More' placement='top' arrow TransitionComponent={Grow}
      >
        <button className='action'>
        <MoreHoriz className='icon'/> 
        </button>
      </Tooltip>
    </span>
  </span>
}