import React from "react";
import Topheader from "./component/Topheader";
import Navbar from "./component/Navbar";
import Hero from "./component/Hero";
import Flashsales from "./component/Flashsales";

export default function App() {
  return (
    <div>
      <Topheader />
      <Navbar />
      <Hero />
      <Flashsales />
    </div>
  );
}