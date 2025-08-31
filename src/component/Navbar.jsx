import React from 'react'
import Logo from "/images/Logo.png";
import Search from "/images/Search.png";
import Wishlist from "/images/Wishlist.png";
import Cart from "/images/Cart.png";

export default function Navbar() {
  return (
    <div>
      <div>
        <nav className='flex items-center justify-between p-3 px-20 mt-4 '>
          <img src={Logo} alt="" />
          <ul className='flex items-center gap-12 text-center font-medium '>
            <li><a href=""><u>Home</u></a></li>
            <li><a href="">Contact</a></li>
            <li><a href="">About</a></li>
            <li><a href=""></a>Sign Up</li>
          </ul>

          <div className='flex items-center gap-8'>
            <h3 className='  bg-[#F5F5F5] flex items-center gap-4 border rounded-md border-none p-3 '>
              what are you looking for?
              <img src={Search} alt="" />
            </h3>
            <div className='flex items-center gap-4'>
              <img src={Wishlist} alt="" />
              <img src={Cart} alt="" />
            </div>
          </div>
        </nav>
        <hr />
      </div>
    </div>
  )
}
