import React from "react";
import Arrowleft from "/images/Arrowleft.png";
import Line from "/images/Line.png";
import Applelogo from "/images/Applelogo.png";
import Arrowright from "/images/Arrowright.png";
import Loading from "/images/Loading.png";
import Heroendframe from "/images/Heroendframe.png";

export default function Hero() {
  return (
    <div className="flex items-center">
      <div className="flex">
        <ul className="flex flex-col gap-4 p-10 px-20">
           <li className="flex gap-4">Woman's Fashion <img
              src={Arrowleft}
              alt=""
              className="pt-1"/>
            </li>
           <li className="flex gap-4">Men's Fashion <img
              src={Arrowleft}
              alt=""
              className="pt-1" />
           </li>
           <li>Electronics</li>
           <li>Home & Lifestyle</li>
           <li>Medicine</li>
           <li>Sports & Outdoor</li>
           <li>Baby's & Toys</li> 
           <li> Groceries & Pets</li>
           <li>Health & Beauty</li>
        </ul> 
         <img
          src={Line}
          alt="" className="bg-black h-100"/>

      </div>
         <div className="flex justify-between  bg-black py-5 m-8 rounded-md ">
       <div className=" flex flex-col gap-3 m-10"> 
            <div className="flex items-center gap-5">
                <img src={Applelogo} alt="" />
                <h3 className="text-white">
                    iPhone 14 Series
                </h3>
            </div>
            <h1 className="text-white font-bold text-5xl">
                Up to 10% <br /> off Voucher
            </h1>
            <div className="flex items-center mt-6 gap-2">
                <h3 className="text-white "><u>Shop Now</u></h3>
                <img src={Arrowright} alt="" className="pt-1" />
            </div>
       </div> 
       <div>
        <img src={Heroendframe} alt=""/>
       </div>
    
      </div>
      <img src={Loading} alt="" className="absolute bottom-15 left-1/2 ml-15" />
    </div>
  );
}
