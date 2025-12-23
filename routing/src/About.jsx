import React,{useEffect} from 'react'

const About = () => {
   useEffect(()=>{
      document.title ="Hey now you are on About page enjoy🔥";
      console.log("component mounted!");
      
      
      return()=>{
        document.title="vite app";
      console.log("component unmounted!");
      };
    },);
  return (
    <div>
         <h1 className='text-4xl text-center'  >“We are passionate about what we do😏😏        .”</h1>
    </div>
  )
}

export default About
