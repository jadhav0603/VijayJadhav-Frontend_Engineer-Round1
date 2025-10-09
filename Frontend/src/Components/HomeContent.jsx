import React from 'react'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {faPhone, faShare, faCertificate } from "@fortawesome/free-solid-svg-icons";
import {faHeart } from "@fortawesome/free-regular-svg-icons";

const HomeContend = () => {
  return (
    <div className='flex flex-wrap justify-between py-4 items-center text-lg md:text-xl'>
      <div>
        <div className='flex gap-1 md:gap-3 font-bold items-center '>
          <h1 className='text-lg md:text-xl'>RPS Sargam </h1>
          <h2 className='bg-[#ecfbd3] px-4 '>
            <FontAwesomeIcon icon={faCertificate}  className='text-green-300'/>
            RERA</h2>
          <h2 className='bg-[#ecfbd3] px-4 '>Negotiable</h2>
        </div>
        <div>Naugoan, NCR-Alwar Belt</div>
      </div>

      <div>
        <div className='flex flex-col gap-1 md:gap-3 font-bold items-center'>
          <h1 className='md:text-xl text-lg'>₹10 CR - ₹20 Cr</h1>
          <div> 
            <FontAwesomeIcon className='bg-[#eceef1] p-2 mx-1' icon={faPhone} />
            <FontAwesomeIcon className='bg-[#eceef1] p-2 mx-1' icon={faHeart} />
            <FontAwesomeIcon className='bg-[#eceef1] p-2 mx-1' icon={faShare} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default HomeContend
