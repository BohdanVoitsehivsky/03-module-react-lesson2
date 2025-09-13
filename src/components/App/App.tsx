import { useState } from "react";
import Timer from "./Timer/Timer";
import Modal from "../Modal/Modal";



 const App = () => {
  const [isShowTimer, setIsShowTimer] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const openModal = ()=> setIsModalOpen(true);
  const closeModal = ()=> setIsModalOpen(false);
  
  return (
    
    <div>
      <div>
      <h1>Main content of the page</h1>
      <button onClick={openModal}>Open modal</button>
      {isModalOpen && <Modal onClose={closeModal} />}
    </div>
      <button onClick={() => setIsShowTimer(!isShowTimer)}>Toggle timer</button>
{isShowTimer&&<Timer />}

    </div>
  )
}

export default App;





// import axios from "axios"
// import { useEffect, useState } from "react"

// interface ValueState {
//   name: string;
//   height: string,
// 	mass: string,
// 	hair_color: string,
// };


// const App = () => {
//   const [value, setValue] = useState<ValueState|null>(null)
//   const [click, setClick] = useState(1)
//    const [click2, setClick2] = useState(0)
//   // axios.get<ValueState>("https://swapi.info/api/people/1").then(res=> {
//   //   setValue(res.data)
//   // } )
//   useEffect(()=>{
//     console.log("useeffect", click);
    
//   },[click]);

//   useEffect(()=>{
//   //   axios.get<ValueState>(`https://swapi.info/api/people/${click}`)
//   //   .then(res=> {
//   //   setValue(res.data)
//   // } )
//     const fetching = async () => { 

//   const res = await axios.get<ValueState>(
//     `https://swapi.info/api/people/${click}`
//   );
//   setValue(res.data)
//    };
//    fetching()
//   },[click]);
  
  
//   console.log("def code");
  
//   return (
//     <div>
//       <button onClick={()=> setClick((prev)=> prev + 1)}>{click}</button>
//       <br/>
//       <button onClick={()=> setClick2((prev)=> prev + 1)}>{click2}</button>
       
//       <br/>
//       {value && (
//         <>
//         <p>{value.name}</p>
//         <p>{value.hair_color}</p>
//         <p>{value.height}</p>
//         <p>{value.mass}</p>
//         </>
//       )}
//     </div>
//   )
// }

// export default App