import { Popconfirm } from 'antd';

const PopupProjects = ({ data, id , onclick , deleteProject}) => {
  let popsData = data.filter((e) => {
    return e._id == id;
  });
  console.log(popsData);
const cancel = (e) => {
  console.log(e);
  toast.error("Click on No");
};
  return (
    <div className="w-[100vw] h-[100vh] fixed top-0 bg-popup">
    <div className=" bg-white shadow-card fixed top-[60px]  left-[calc((100vw-600px)/2)] z-40 w-[600px] rounded-[10px] flex flex-col p-[20px] gap-[10px] h-fit ">
      <div className="flex justify-end">
          <i className="fa-solid fa-xmark text-[20px] cursor-pointer " onClick={onclick} ></i>
      </div>
      <h1 className="text-[30px] font-medium ">
        <span className="text-[25px]">Project Name: </span>
        {popsData[0]?.Projectname}
      </h1 >
      <p className="text-[25px] font-medium ">
        Language: {popsData[0]?.language.toString()}
      </p><p className="text-[18px] font-medium">Description:</p>
      <p className="text-[18px]  text-justify">{popsData[0]?.description}</p>
      <h3 className="text-[20px] font-medium ">Tasks:</h3>
      <ol className="flex flex-col gap-[10px]">
                      {popsData[0]?.task.map((el, i)=>{
                        return(
                          <li key={el._id} className="flex flex-col gap-[5px]" >
                            
                            
                            <p>{i+1}. {el?.Taskname}: </p>
                            <p>{el?.Description}</p>
                            
                            </li>
                        )
                      })}
                    </ol>
      <div className=" flex justify-center items-center gap-[350px]">
       
        <Popconfirm
                      title="Delete the task"
                      description="Are you sure to delete this project?"
                      onConfirm={()=>deleteProject(id)}
                      onCancel={cancel}
                      okText="Yes"
                      cancelText="No"
                    >
        <button className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition cursor-pointer">
                    Delete
        </button>
        </Popconfirm>
      </div>
    </div>
    
    </div>
  );
};

export default PopupProjects;
