import { createContext, useState } from "react";



export const CityContextAPI = createContext()

const CityContextProvider = ({children})=>{
    const [city, setCity] = useState("Gurgaon")
    const [searchData, setSearchData] = useState("")
    const [loading, setLoading] = useState(true)

    return(
        <CityContextAPI.Provider value={{city, setCity,searchData,setSearchData,loading,setLoading}} >
        {children}
    </CityContextAPI.Provider>
    )

}


export default CityContextProvider