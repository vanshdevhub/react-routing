import React from 'react'

const Card = () => {
  return (
    <div className=' w-[19rem]  h-[22rem] bg-zinc-400 px-2 py-2 rounded-lg hover:scale-[1.1]    '>
     <div className="img rounded-md ">
         <img  className='rounded-md'  src="https://i.pinimg.com/736x/72/e3/12/72e31250399317d509c5e6ad282b05cd.jpg" alt="" />
     </div>
     <div className="content">
        <h2 className='text-2xl font-bold text-center'    >Lamborghini</h2>
        <p  className='font-bold text-center  '   >The Lamborghini roars fiercely as midnight streets blur beneath it.
           Every sharp contour reflects ambition shaped by engineering and artistry.</p>
        <button className='px-2 py-1 bg-black rounded-lg ml-[5rem]'  >read more</button>
     </div>
    </div>
  )
}

export default Card
