import { useEffect, useState } from "react";
import { deletProject, getProject } from "./API/Route";
import PopupProjects from "./PopupProjects";
import ProjectForm from "./ProjectForm";
import toast, { Toaster } from 'react-hot-toast';
import { Popconfirm } from 'antd';
const cancel = (e) => {
  console.log(e);
  toast.error("Click on No");
};


const Project = () => {
  const [projectData, setProjectData] = useState([]);
  const [projectId, setProjectId] = useState();
  const [isform, setIsform] = useState(false);
  const [updateProtject ,setUpdateProtject] = useState({})
  const getProjectData = async () => {
    const res = await getProject();
    setProjectData(res.data);
  };
  //update 
const handleUpdateProject = (ele) =>{
  setUpdateProtject(ele)
  console.log(updateProtject);
  
  formcome()
  
} 

  useEffect(() => {
    getProjectData();

  }, []);

  const formcome = () => {
    setIsform(!isform);
    // console.log(isform);
  };
  const popupShow = (e) => {
    setProjectId(e);
    // console.log(projectId);
  };
  const popupHide = (e) => {
    setProjectId("");
    // console.log(projectId);
  };
  // console.log(projectData);
  const descriptionLimit = (str, n) => {
    if (str.length <= n) {
      return str;
    }

    return str.substring(0, n) + "...";
  };

  // delete
  const handleDeleteProject = async (id) => {
    try {
      const res = await deletProject(id);
      if (res.status === 200) {
        const newUpdatesPosts = projectData.filter((currpost) => {
          return currpost._id !== id;
        });
        setProjectData(newUpdatesPosts);
        setProjectId();
        toast.success("Successfully Deleted");
      }
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <>
      <div>
        <Toaster position="top-center" reverseOrder={false} />
      </div>
      {projectId ? (
        <PopupProjects
          onclick={popupHide}
          data={projectData}
          id={projectId}
          deleteProject={handleDeleteProject}
        />
      ) : null}
      {isform ? (
        <ProjectForm
          formcome={formcome}
          isform={isform}
          setIsform={setIsform}
          updateProtject={updateProtject}
          setUpdateProtject ={setUpdateProtject}
          reload={getProjectData}
        />
      ) : null}
      <div
        className={` ${
          projectId ? "" : ""
        }  flex flex-col items-center gap-[30px] p-[30px]`}
      >
        <h1 className="font-bold text-[35px]">Projects</h1>
        <ol className="grid grid-cols-4 gap-[40px]">
          {projectData.map((ele, i) => {
            return (
              <li
                key={ele._id}
                className="hover:bg-gray-50  w-[300px] h-fit p-[20px] rounded-[10px] flex flex-col shadow-card gap-[20px] cursor-pointer"
              >
                <div
                  onClick={() => popupShow(ele._id)}
                  className="flex flex-col gap-[20px] wrap"
                >
                  <div className="flex gap-[20px] items-center overflow-x-hidden h-[60px]">
                    <p className="text-[18px]">{`${i + 1}.`}</p>
                    <h2 className="text-[20px]">{ele.Projectname}</h2>
                  </div>
                  <div className="flex gap-[5px] h-[50px] ">
                    <p>Language:</p>
                    <p className="overflow-hidden">{ele.language.toString()}</p>
                  </div>
                  <div className="h-[70px]">
                  <p>Description:</p>
                  <p>{descriptionLimit(ele.description, 50)}</p>
                  </div>
                  
                </div>
                <Popconfirm
                      title="Delete the task"
                      description="Are you sure to delete this project?"
                      onConfirm={() => handleDeleteProject(ele._id)}
                      onCancel={cancel}
                      okText="Yes"
                      cancelText="No"
                    >
                <button
                 
                  className="bg-lime-500 text-white px-3 py-1 rounded hover:bg-lime-600 transition cursor-pointer"
                >
                  Delete
                </button>
                </Popconfirm>
                <button
                 onClick={()=>handleUpdateProject(ele)}
                  className="bg-lime-500 text-white px-3 py-1 rounded hover:bg-lime-600 transition cursor-pointer"
                >
                  Edit
                </button>
              </li>
            );
          })}
        </ol>
          {!projectData.length ? (
          <h1 className="text-red-700 aling-center text-[20px]">
            There is no Data Found
          </h1>
        ) : null}
        <button
          disabled={isform}
          onClick={formcome}
          className={` text-white  px-3 py-1 fixed top-[90vh] right-[5vw] rounded  z-2 ${
            isform ? "bg-emerald-800" : "hover:bg-emerald-600"
          }  transition cursor-pointer w-[80px] h-[50px] ${
            isform ? "bg-emerald-800" : "bg-emerald-500"
          }`}
        >
          <i className="text-[20px] fa-solid fa-plus"></i>
        </button>
      </div>
    </>
  );
};

export default Project;
