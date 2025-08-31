import React from 'react'
import Arrowdown from "/images/Arrowdown.png";

export default function  Topheader() {
  return (
    <div>
      <div className= 'px-20 bg-[#000000] flex items-center p-4 justify-between border-md'>
        <h3 className='text-white pl-65 flex items-center gap-5' >
          Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%! <span className='font-bold'><u>ShopNow</u>
          </span>
        </h3>
        <div>
          <h3 className='text-white flex items-center justify-end gap-2' >
            English
            <img src={Arrowdown} alt="" className='pt-1 font-bold' />
          </h3>
        </div>
      </div>
    </div>
  )
}
