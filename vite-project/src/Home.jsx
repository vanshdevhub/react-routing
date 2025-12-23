import React from 'react'

const Home = () => {
  return (
    <div className='w-[30rem] h-[30rem] bg-amber-200  ml-[32rem] mt-[5rem] rounded-2xl'  >
        <h1 className='text-5xl ml-28' >Login form</h1>
         <label htmlFor="name" className='text-3xl mt-9 ml-3 '  >Name:</label>
         <input className='border-2'   type="text" id='name' placeholder='ENTER YOUR NAME' /><br />
         <label htmlFor="phoneno" className='text-3xl ml-3  '  >Phone no:</label>  
         <input className='border-2'   type="number" id='phoneno'placeholder='ENTER YOUR PHONE NO'  /> <br />
         <label className='text-3xl ml-3'   htmlFor="Date Of Birth">Date Of Birth:</label>
         <input  className='border-2'  type="number" id='date of birth' placeholder='ENTER YOUR DOB' /><br />
         <label className='text-3xl ml-3 '  htmlFor="id">Email Id: </label>
         <input className='border-2'   type="text"  id='id' placeholder='ENTER YOUR EMAIL ID'     /><br />
         <button className='text-2xl ml-36 mt-12 border-2 bg-emerald-200 rounded-3xl w-36' >Submit</button>
    </div>
  )
}

export default Home
