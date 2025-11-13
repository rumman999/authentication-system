import React from 'react'
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="flex h-screen justify-center items-center text-4xl font-bold text-center">
        <h1>Home Page</h1>
        <div className="flex flex-col justify-around p-2">
            <Link to='/login' class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 m-2 rounded">
  Login
</Link>
    <Link to='/register' class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 m-2 rounded">
  Signup
</Link>
<Link to='/member' class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 m-2 rounded">
  Members
</Link>
        </div>
    </div>
  )
}

export default Home