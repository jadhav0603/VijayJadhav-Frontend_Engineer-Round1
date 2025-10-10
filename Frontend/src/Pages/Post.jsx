import axios from 'axios'
import React, { useContext, useEffect, useState } from 'react'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'
import { CityContextAPI } from '../ContextAPI/CityContexAPI'

const Post = () => {
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(true) 

    const {searchData} = useContext(CityContextAPI)

    useEffect(()=>{
        setLoading(true)
        const fetchData = async()=>{
        try {
            const response = await axios.get('https://jsonplaceholder.typicode.com/posts')
            setData(response.data)
            setLoading(false)
        } catch (error) {
            console.log(error)
        }
        }

        fetchData()
    },[])

    // console.log(data)

    const filterData = data.filter((ele)=>{
        const query = searchData?.trim() || ""
        if(!query) return true

        const regex = new RegExp(query, "i")

        return regex.test(ele.title) || regex.test(ele.body)
    })

    console.log("filter - ", filterData)

  return (
    <div className='m-0 p-0 overflow-hidden'>

        <div className=''>

        <Navbar />
        </div>


        {(loading) ? <p>Loading....</p> :
        <div className='py-5 px-8 '>
                  {
        filterData.map((ele, index)=>(
            <div key={index} className='p-2 bg-blue-100 m-2 md:mx-20 rounded-lg'>
            <h1 className='font-semibold text-lg mb-2 md:text-xl'> {ele.title} </h1>
            <p>{ele.body}</p>
            </div>
        ))
      }
        </div> }


        <Footer />

    </div>
  )
}

export default Post
