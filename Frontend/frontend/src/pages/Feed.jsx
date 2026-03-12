import React from 'react'
import { useState, useEffect} from 'react'
import axios from 'axios'

const Feed = () => {
  const [posts,setPosts] = useState([{
        _id:"1",
        caption:"Happy Holi",
        image:"https://ik.imagekit.io/robiluqtn/image_-LqLqW458.jpg?updatedAt=1773250904599"
    }])

    useEffect(() => {
        axios.get('http://localhost:3000/posts')
            .then(response => {
                setPosts(response.data.posts);
            })
            .catch(error => {
                console.error('Error fetching posts:', error);
            });

    }, [])

    return (
    <section className='feed-section'>
        <h1>Feed</h1>
        {
            posts.length > 0 ? (
                posts.map((post) => (
                    <div className='post-card' key={post._id}>  
                        <img src={post.image} alt={post.caption} />
                        <p>{post.caption}</p>
                    </div>
                ))
            ) : (
                <p>No posts available</p>
            )
        }
    </section>
  )
}

export default Feed
