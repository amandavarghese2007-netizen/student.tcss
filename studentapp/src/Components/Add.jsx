import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'


const Add = () => {
    var navigate=useNavigate()
    const[student,setstudent]=useState({name:"",age:"",dept:"",mark:""})


    const inputHandler=(e)=>{
         setstudent({...student,[e.target.name]: e.target.value})
        console.log(student)


    }


    const addstudent =()=>{
        axios.post("http://localhost:3000/add",student)
        .then((res)=>{
            alert(res.data)
            navigate("/")
        })
    }


  return (
    <div class="flex flex-col items-center p-10 space-y-4">
        <h2>Add student </h2>
       
        <input class='rounded outline p-2'  type="text"
        placeholder='enter Name'
        name='name' value={student.name} onChange={inputHandler} />
       
        <input class='rounded outline p-2'  type="number"
        placeholder='enter Age'
        name='age'  value={student.age} onChange={inputHandler}/>


        <input class='rounded outline p-2'  type="text"
        placeholder='enter Department'
        name='dept' value={student.dept} onChange={inputHandler}/>


        <input class='rounded outline p-2'  type="number"
 placeholder='enter mark'
        name='mark' value={student.mark} onChange={inputHandler}/>


        <button class="bg-green-500 text-white
        px-2 py-1 rounded" onClick={addstudent}>submit</button>






    </div>
  )
}


export default Add
