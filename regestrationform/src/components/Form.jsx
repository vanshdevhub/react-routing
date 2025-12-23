import React from 'react'

const Form = () => {
  return (
    <div className='w-100 h-120 bg-blue-400 ml-148 mt-28 rounded-2xl  px-2 py-2 '>
      <div className="head">
        <h1 className='text-2xl font-bold text-center  '   >Regestration Form</h1>
      </div>
       <div class="mb-4">
                <label class="block font-bold  text-gray-800 text-center mb-2">Full Name</label>
                <input  className='w-full px-3 py-2 border rounded-lg text-center text-2xl bg-amber-50'  type="text" 
                        
                       placeholder="Enter your name"
                       require />
            </div>
             <div class="mb-4">
                <label class="block  font-bold text-center text-gray-800 mb-2">Email</label>
                <input type="email" 
                       className="w-full px-3 py-2 border rounded-lg  bg-amber-50 text-2xl text-center " 
                       placeholder="Enter your email"
                       required />
            </div>
             <div class="mb-4">
                <label class="block text-gray-800 font-bold text-center mb-2">Password</label>
                <input type="password" 
                       className="w-full px-3 py-2 border rounded-lg   bg-amber-50 text-2xl text-center " 
                       placeholder="Create a password"
                       required />
            </div>
            <button type="submit" 
                    class="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600">
                Create Account
            </button>
            
    </div>
  )
}

export default Form
