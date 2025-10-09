import { createContext, useState } from "react";


export const CityContextAPI = createContext()

const CityContextProvider = ({children})=>{
    const [city, setCity] = useState("Gurgaon")

    return(
        <CityContextAPI.Provider value={{city, setCity}} >
        {children}
    </CityContextAPI.Provider>
    )

}


export default CityContextProvider