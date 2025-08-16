// src/App.jsx
import React from "react";
import ProductCard from "./ProductCard";
import "./App.css";

function App() {
  const products = [
    {
      id: 1,
      image: "https://static1.hotcarsimages.com/wordpress/wp-content/uploads/wm/2023/01/toyota-supra-rz-restomod-hotcars-1287-3-1.jpg",
      name: "toyota-supra mk4",
      price:  2100000,
      description: "The iconic model from the early 90s, notable for the 2JZ-GTE twin-turbo engine",
    },
    {
      id: 2,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVDi6Rhb5QGfsL0lWym9nOqVhoq78r02G5LA&s",
      name: "Nissan Skyline (R32 R34)",
      price: 2760000,
      description: "Generations like R32, R33, and R34 are fan favorites—known as “Godzilla” for its dominance in racing",
    },
    {
      id: 3,
      image: "https://strapi-zervtek.s3.ap-southeast-1.amazonaws.com/image0_5c1a36e418.webp",
      name: "Mazda RX-7 (FC/FD)",
      price: 3000000,
      description: "Featuring a lightweight Wankel rotary engine, the FD RX-7 earned multiple awards, including “Import Car of the Year” by Motor Trend",
    },
    {
      id: 4,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbHLNtV19zyDwFsfzoa-j0x8bGUE67X9t6Qw&s",
      name: "Honda NSX (NA1)",
      price: 1700000,
      description: "Hondas answer to exotic sports cars. Powered by a V6 with ~280 bhp, it hits 0 62 mph in ~5.5 seconds and reaches a top speed of 170 mph",
    },
    {
      id: 5,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3rUA0mSTHZr_KaHla0ljWXUVKPcG-03k_aA&s",
      name: "Nissan Silvia (S13 S15)",
      price: 2000000,
      description: "The S15 is a drifters favorite thanks to its lightweight setup and tunability",
    },
    {
      id: 6,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpY7MG_ZrKu1_lQcLc2PFb9I39SrFnIbXaNg&s",
      name: "Toyota Chaser (X-series)",
      price: 1000000,
      description: "A mid-size “luxury sports sedan” that became popular in the drifting scene",
    },
    {
      id: 7,
      image: "https://global.toyota/pages/news/images/2017/10/05/1330_century/20171005_02_ogp.jpg",
      name: "Toyota Century",
      price: 180000,
      description: "Japans ultra-luxury chauffeur sedan, historically equipped with V-12 engines",
    },
    {
      id: 8,
      image: "https://imgcdnblog.carmudi.com.ph/wp-content/uploads/2020/07/13132457/download-1-2.png",
      name: "Mitsubishi Lancer Evolution (Evo I–X)",
      price: 851000,
      description: "he Evo is Mitsubishi’s rally-bred sports sedan, born to compete in the World Rally Championship",
    },
  ];

  return (
    <div className="app">
      <h1 className="title">Lenjohn Speedworks</h1>
      <div className="product-list">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            image={product.image}
            name={product.name}
            price={product.price}
            description={product.description}
          />
        ))}
      </div>
    </div>
  );
}

export default App;