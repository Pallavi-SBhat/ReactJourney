import React from 'react'

const UserCard = ({user}) => {
  return (
    <div className='bg-white w-90 p-6 rounded-xl flex  flex-col items-center justify-between gap-4'>
        <div>
        <img className='w-20 h-20 rounded-full' src={user.image} alt="" />
      </div>
      <div>
        <h1>{user.name}</h1>
        <p>{user.email}</p>
      </div>
      <button className='bg-blue-500 text-white p-2 rounded'>Delete</button> 
    </div>
  )
}

export default UserCard
