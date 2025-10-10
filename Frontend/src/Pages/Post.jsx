import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'

const Post = () => {
    const [data, setData] = useState([])

    useEffect(()=>{
        const fetchData = async()=>{
        try {
            const response = await axios.get('https://jsonplaceholder.typicode.com/posts')
            setData(response.data)
        } catch (error) {
            console.log(error)
        }
        }

        fetchData()
    },[])

    console.log(data)

  return (
    <div>

        <Navbar />


        <div className='py-5 px-8'>
                  {
        data.map((ele, index)=>(
            <div key={index} className='p-2 bg-blue-100 m-2 md:mx-20 rounded-lg'>
            <h1 className='font-semibold text-lg mb-2 md:text-xl'> {ele.title} </h1>
            <p>{ele.body}</p>
            </div>
        ))
      }
        </div>


        <Footer />

    </div>
  )
}

export default Post
