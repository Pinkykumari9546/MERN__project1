import React, { useEffect, useState } from 'react'
import axios from "axios"

const Feed = () => {

    const [posts, setPosts] = useState([
        {
            _id:"1",
            image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOlNfK8W0U4ax-S5NkO_-6P6El29ZKUAmeB2hqOtOqBYbI04pvcOrtzzQ&s=10",
            caption:"Beautiful flower",
        }
    ])

    useEffect(() => {
      axios.get("http://localhost:3000/posts")
      .then((res)=>{
        setPosts(res.data.posts)
      })
    }, [])
    

  return (
    <section className='flex justify-center items-center flex-wrap  w-full min-h-screen gap-2 bg-cyan-200'>
        {
            posts.length > 0 ? (
                posts.map((post) => (
                    <div key={post._id} className='w-60 bg-white p-4 m-4 h-80 rounded'>
                        <img src={post.image} alt={post.caption} className='w-full h-[80%]  rounded'/>
                        <p className='p-2 bg-rose-100 mt-2 font-semibold rounded text-center'>{post.caption}</p>
                    </div>

                ))
            ) : (
                <h1>No posts available</h1>
            )
        }
    </section>
  )
}

export default Feed