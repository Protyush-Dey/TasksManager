import {  Popover } from 'antd';
import { useEffect, useState } from 'react';
import { Link } from 'react-router';
const Detail = () => {
  
const [data ,setData]=useState(JSON.parse(localStorage.getItem("detail")))
  

  // setData()
  console.log(data);
 
  return (
    <>
      <div className="flex flex-col  items-center gap-[50px] p-[20px]">
        <h1 className="text-[30px] font-bold">Details of {data.name}</h1>
        <div>
          <div className="flex gap-[20px] items-end">
            <h3 className="text-[25px] ">Name:</h3>
            <h1 className="text-[30px] ">{data.name}</h1>
          </div>
          <div className="flex gap-[20px] items-end">
            <h3 className="text-[25px] ">Email:</h3>
            <h1 className="text-[30px] ">{data.email}</h1>
          </div>
          <div className="flex gap-[20px] items-end">
            <h3 className="text-[25px] ">Roll:</h3>
            <h1 className="text-[30px] ">{data.roll}</h1>
          </div>
          <div className="flex flex-col gap-[20px]">
            <h3 className="text-[25px] ">Projects:</h3>
           
                <table className="min-w-[80vw] table-auto border-collapse border border-gray-300 shadow-md rounded-lg overflow-hidden">
          <thead className="bg-gray-100">
            <tr>
              <th
                scope="col"
                className="border border-gray-300 px-4 py-2 text-left font-semibold"
              >
                S.No
              </th>
              <th
                scope="col"
                className="border border-gray-300 px-4 py-2 text-left font-semibold"
              >
                Name
              </th>
              <th
                scope="col"
                className="border border-gray-300 px-4 py-2 text-left font-semibold"
              >
                Language
              </th>
              <th
                scope="col"
                className="border border-gray-300 px-4 py-2 text-left font-semibold"
              >
                Description
              </th>
              <th
                scope="col"
                className="border border-gray-300 px-4 py-2 text-left font-semibold"
              >
                Task
              </th>
              
            </tr>
          </thead>
           <tbody>
            {data?.project.map((ele, i) => {
              return (
                <tr className="hover:bg-gray-50" key={ele._id}>
                  <td className="border border-gray-300 px-4 py-2">{i + 1} </td>
                  <td className="border border-gray-300 px-4 py-2">
                    {ele.Projectname}
                  </td>
                  <td className="border border-gray-300 px-4 py-2">
                    {ele.language.toString()}
                  </td>
                  <td className="border border-gray-300 px-4 py-2">
                    {ele.description}
                  </td >
                  <td className="border border-gray-300 px-4 py-2">
                    <ol>
                      {ele?.task.map((el, i)=>{
                        return(
                          <li key={el._id} className="flex flex-col gap-[10px]" >
                            <Popover content={el.Description} title="Description" className="flex gap-[10px] cursor-pointer">
                            <p>{i+1}.</p>
                            <p>{el.Taskname} </p>
                            </Popover>
                            </li>
                        )
                      })}
                    </ol>
                  </td>
                </tr>
              );
            })}
          </tbody> 
        </table>
          </div>
        </div>
        <Link to='/studentlist' ><button  className="bg-lime-500 text-white px-3 py-1 rounded hover:bg-lime-600 transition cursor-pointer">Back</button></Link>
      </div>
    </>
  );
};
export default Detail;
