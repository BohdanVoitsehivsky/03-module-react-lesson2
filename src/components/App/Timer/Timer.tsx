import { useEffect, useState } from "react"


const Timer = () => {
    const [timer, setTimer] = useState(new Date());
    useEffect(() => {
      const id =  setInterval(() => {
        setTimer(new Date());

        console.log("setinterval", Date.now());
        
        
        
    }, 1000);
    
    return ()=> {
        console.log("clearInterval");
        clearInterval(id)
    }
     
    }, [])
    
//    useEffect(()=>{
//     console.log('mount >>>>>');
    
//     return ()=> {
//         console.log('unmount');
        
//     }
//    },[])
  return (
    <div>{timer.toLocaleTimeString()}</div>
  )
}

export default Timer