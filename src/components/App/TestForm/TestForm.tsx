import { useId } from "react";


 const TestForm = () => {
    // const handleSubmit = (event: React.FormEvent<HTMLFormElement>

  // ) => { 
  //   event.preventDefault()
    
  //   // FormData
  //   const formData = new FormData(event.currentTarget)
   
  //   // const email = formData.get("email") as string;
  //   // const userName = formData.get("userName") as string;
  
  //    event.currentTarget.reset();

  // }


    //    const handleSubmit = (formData: FormData) => { 
    
//       const email = formData.get("email") as string;
//     const userName = formData.get("userName") as string;
    
// console.log("email", email);
// console.log("userName", userName);


//   }
  const handleSubmit = (formData: FormData) => { 
    
//       const email = formData.get("email") as string;
//     const userName = formData.get("userName") as string;
    
// console.log("email", email);
// console.log("userName", userName);
const values = Object.fromEntries(formData)
console.log(values);

  };
//  const userNameId = useId();
//  const emailId = useId();
const id = useId()
  return (
      <form action={handleSubmit}>
      {/* <form onSubmit={handleSubmit}> */}
      <label htmlFor={`${id}-userName`}>Name</label>
      <br/>
      <input type="text" name="userName" id={`${id}-userName`} />
      <br/>
      <label htmlFor={`${id}-email`}>email</label>
      <br/>
      <input type="text" name="email" id={`${id}-email`} />
      <br/>
      <br/>
      <button type="submit">Submit</button>
    </form>
  );
};

export default TestForm;