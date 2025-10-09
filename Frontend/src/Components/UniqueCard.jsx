import React from 'react'

const UniqueCard = ({title}) => {
  return (
    <div className='flex flex-col flex-wrap border border-blue-200 bg-[#f1f8ff] p-2 rounded-lg'>
          <h1 className='font-bold my-2'>{title}</h1>
          <p className="">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio
            veniam, sed dolorum sit amet consectetur adipisicing blanditiis fuga alias?
          </p>
    </div>
  )
}

export default UniqueCard
