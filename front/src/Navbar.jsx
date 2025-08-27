import { NavLink, Outlet } from 'react-router'
const Navbar = () => {
  return (
  <>
    <div className='flex p-[20px] justify-between items-center '>
        <h1 className='text-[30px] font-logo font-bold'>Task Manager</h1>
        <ul className='flex gap-[20px] text-[18px] cursor-pointer'>
            <li className='hover:text-green-600 transition 0.3s font-medium'><NavLink to='/' >Home</NavLink></li>
            <li className='hover:text-green-600 transition 0.3s font-medium'><NavLink  to='/studentlist' >Student list</NavLink></li>
            <li className='hover:text-green-600 transition 0.3s font-medium'><NavLink to='/project' >Projects</NavLink></li>
            <li className='hover:text-green-600 transition 0.3s font-medium'><NavLink to='/task' >Tasks</NavLink></li>
        </ul>
    </div>
    <Outlet></Outlet>
    </>
  )
}

export default Navbar