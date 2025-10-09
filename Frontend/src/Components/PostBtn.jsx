import React from 'react'

const PostBtn = ({className}) => {
  return (
     <button className={`${className} w-60 justify-center md:ml-6 md:h-9 bg-[#f8f9fa] text-[#104685] font-medium px-4 rounded-lg flex flex-wrap items-center`}>
        Post Property
        <span className=" text-xs md:text-sm font-semibold bg-[#ecfbd3] px-1.5 ml-2 rounded">
          Free
        </span>
      </button>
  )
}

export default PostBtn
