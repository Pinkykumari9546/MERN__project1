import React from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'



const CreatePost = () => {


    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()

        console.log(e.target);
        
        const formData = new FormData(e.target)

        axios.post("http://localhost:3000/create-post", formData)
        .then((res)=>{
            
            navigate("/feed")
            
        })
        .catch((err)=>{
            console.log(err);
            alert("Error while creating post")
            
        })
    }

    

  return (
    <div className='h-screen w-full flex justify-center items-center'>
        <section className='flex flex-col   bg-lime-200 p-8 rounded-lg w-100'>
        <h1 className='font-bold text-3xl text-center mb-8'>Create Post</h1>

        <form onSubmit={handleSubmit} className='flex flex-col  gap-5 '>
            <input type="file" name="image" accept='image/*' className='p-5 rounded-lg bg-pink-50 file:bg-lime-400 file:p-2 file:rounded file:mr-6 file:cursor-pointer' />
            <input type="text" name='caption' placeholder='Enter Caption' required className='p-5 rounded-lg bg-pink-50 focus:outline-0'/>
            <button type='submit' className='bg-lime-800 p-2 rounded text-white font-bold text-lg w-34 ml-23 cursor-pointer hover:bg-lime-700'>Submit</button>
        </form>
    </section>
    </div>
    
  )
}

export default CreatePost