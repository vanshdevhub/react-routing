import React, { useEffect } from 'react'

const Home = () => {
  useEffect(()=>{
    document.title ="Hey now you are on home page enjoy🔥";
    console.log("component mounted!");
    
    
    return()=>{
      document.title="vite app";
    console.log("component unmounted!");
    };
  },);
  return (
    <div>
      <h1 className='text-4xl text-center'>Welcome to a better way to get things done 😏.</h1>
    </div>
  )
}

export default Home
