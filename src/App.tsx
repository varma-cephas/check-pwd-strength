import {useState } from "react"

function App() {
  const [formVal, setFormVal] = useState<FormDataEntryValue|null>();
  const [checkPwdRequirement, setCheckPwdRequirement] = useState({
    passedPwdLength:false,
    passedUpperCase:false,
    passedLowerCase:false,
    passedDigit: false,
  });
  const pwdRequirements = ["At least 8 characters", "Contains uppercase characters", "Contains lowercase characters", "Contains a digit"];

  const pwdRequirementsCheckboxes = pwdRequirements.map((requirement,ind)=>{
   switch(requirement){
    case "At least 8 characters":
      //logic
      return(
        <li key={ind} className="flex items-center gap-4 mb-2">
          <input type="checkbox" disabled checked={checkPwdRequirement.passedPwdLength? true : false} className={checkPwdRequirement.passedPwdLength? "appearance-none rounded-full border h-5 w-5 bg-gray-400 border-gray-400" : "appearance-none border-gray-400 rounded-full border h-5 w-5"} />
          <p className="text-gray-500">{requirement}</p>
        </li>
      )
      break
    case "Contains uppercase characters":
      //logic
      return(
        <li key={ind} className="flex items-center gap-4 mb-2">
          <input type="checkbox" disabled checked={checkPwdRequirement.passedUpperCase? true : false} className={checkPwdRequirement.passedUpperCase? "appearance-none rounded-full border h-5 w-5 bg-gray-400 border-gray-400" : "appearance-none border-gray-400 rounded-full border h-5 w-5"}/>
          <p className="text-gray-500">{requirement}</p>
        </li>
      )
      break
    case "Contains lowercase characters":
      //logic
      return(
        <li key={ind} className="flex items-center gap-4 mb-2">
          <input type="checkbox" disabled checked={checkPwdRequirement.passedLowerCase? true : false} className={checkPwdRequirement.passedLowerCase? "appearance-none rounded-full border h-5 w-5 bg-gray-400 border-gray-400" : "appearance-none border-gray-400 rounded-full border h-5 w-5"}/>
          <p className="text-gray-500">{requirement}</p>
        </li>
      )
      break
    case "Contains a digit":
      //logic
      return(
        <li key={ind} className="flex items-center gap-4 mb-2">
          <input type="checkbox" disabled checked={checkPwdRequirement.passedDigit? true : false} className={checkPwdRequirement.passedDigit? "appearance-none rounded-full border h-5 w-5 bg-gray-400 border-gray-400" : "appearance-none border-gray-400 rounded-full border h-5 w-5"}/>
          <p className="text-gray-500">{requirement}</p>
        </li>
      )
      break
    default:
      return ""
   }
  })

  function hanldeFormData(formData:FormData){
    setFormVal(formData.get("pwd-field"))
    // console.log(formVal)
  }

  function handleFormValUpdate(evnt:React.ChangeEvent<HTMLInputElement>){
   const target = evnt.target as HTMLInputElement
   if(target.value.length>=8)setCheckPwdRequirement(prevPwdReq=>({...prevPwdReq,passedPwdLength: true}))
   if(target.value.length<8)setCheckPwdRequirement(prevPwdReq=>({...prevPwdReq,passedPwdLength: false}))

   if(target.value.split("").map(val=>Number.isInteger(Number(val)) === true).includes(true)){
     if(target.value.split("").map(val=>typeof Number.parseInt(val)==="number").includes(true))setCheckPwdRequirement(prevPwdReq=>({...prevPwdReq,passedDigit: true}))
    // console.log(target.value)
      return
  }
  
   if(target.value.split("").map(val=>typeof Number.parseInt(val)!=="number").filter(item=>item===true)[0]===undefined)setCheckPwdRequirement(prevPwdReq=>({...prevPwdReq,passedDigit: false}))

   if(target.value.split("").map(val=>val.toUpperCase()===val).includes(true))setCheckPwdRequirement(prevPwdReq=>({...prevPwdReq,passedUpperCase: true}))
   if(target.value.split("").map(val=>val.toUpperCase()===val).filter(item=>item===true)[0]===undefined)setCheckPwdRequirement(prevPwdReq=>({...prevPwdReq,passedUpperCase: false}))

   if(target.value.split("").map(val=>val.toLowerCase()===val).includes(true))setCheckPwdRequirement(prevPwdReq=>({...prevPwdReq,passedLowerCase: true}))
   if(target.value.split("").map(val=>val.toLowerCase()===val).filter(item=>item===true)[0]===undefined)setCheckPwdRequirement(prevPwdReq=>({...prevPwdReq,passedLowerCase: false}))

  //  console.log(target.value)
  
  }


  return (
    <>
      <form action={hanldeFormData} className="border border-gray-400 rounded-md mx-25 my-15 p-3 text-center">
        <div className="w-[fit-content] mx-auto">
        <h1 className="text-2xl font-bold text-gray-800">Create Password</h1>
        <p className="my-2 text-gray-500">Enter a secure password</p>
        <input type="password" className="border w-full my-4 rounded-md border-gray-500" name="pwd-field" onChange={handleFormValUpdate}/>
          <h2 className="text-left my-2 text-gray-800 font-bold">Password Requirements</h2>
          <ul>
            {pwdRequirementsCheckboxes}
          </ul>
        {checkPwdRequirement.passedDigit && checkPwdRequirement.passedLowerCase && checkPwdRequirement.passedUpperCase && checkPwdRequirement.passedPwdLength?
        <input type="submit"   value="Submit" className="border w-full bg-gray-700 text-white font-semibold rounded-md p-1 my-5 cursor-pointer" />:
        <input type="submit"   value="Submit" disabled className="border w-full bg-gray-400 text-white font-semibold rounded-md p-1 my-5 cursor-pointer" />
        }         
        </div>
      </form>
    </>
  )
}

export default App
        