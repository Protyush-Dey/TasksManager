import { Link } from 'react-router'
const Home = () => {
  return (
    <>
    <div className='shadow-card w-fit h-[400px] p-[20px] flex items-center rounded-3xl pr-0 mx-auto my-[calc((100vh-400px)/2)]'>
        <img className="w-[300px] " src="../public/home.jpg" alt="home" />
        <div className='shadow-card h-[400px] rounded-3xl flex flex-col justify-center items-end p-[30px] gap-[20px]' >
        <h1 className='text-[30px]'>Welcome To task maneger </h1>
        <Link to='/studentlist' ><i  className="fa-solid fa-arrow-right text-[25px] cursor-pointer"></i></Link>
    </div>
    </div>
    
    
    </>
  )
}

export default Home