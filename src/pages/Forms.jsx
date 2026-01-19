import React, { useState } from 'react'
import Steppercompnent from '../components/Steppercompnent'
import Priveiw from '../components/Priveiw'
 

const Forms = () => {

const [isfinishclick,setfinishclick]=useState(false)

const [resumeDtata,setresumeData]=useState({
  fullName:"",
  jobTitle:"",
  jobLocation:"",
  email:"",
  phNo:"",
  gitLink:"",
  linkedinLink:"",
  portfolioLink:"",
  courseName:"",
  collegeName:"",
  university:"",
  yop:"",
  jobName:"",
  companyName:"",
companyLocation:"",
jobDuration:"",
skills:[],
summary:""
})

  return (
 <div className='row mt-5'>
  <div className='col-md-6'>
   <Steppercompnent resumeDtata={resumeDtata} setresumeData={setresumeData} setfinishclick={setfinishclick} />

  </div>
  <div className='col-md-6'>
<Priveiw resumeData={resumeDtata} isfinishclick={isfinishclick} />
  </div>

 </div>
  )
}

export default Forms