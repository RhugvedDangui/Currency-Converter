import { useEffect, useState } from "react";      

function useCurrencyInfo(){
    const [data,  setData] = useState({})
    useEffect(() => {
        fetch('https://api.currencyapi.com/v3/latest?apikey=cur_live_Nk8jnkolDLFYZtH1OzKzSlXD7HtlPjXRCawb3qVU')
        .then((res) => res.json())
        .then((res)=> setData(res['data']))
    }, 
    [])
    return data;
}
 
export default useCurrencyInfo;