import { useState , useEffect } from "react";
import {  postProjectdata, updateproject } from "./API/Route";
import toast, { Toaster } from "react-hot-toast";
import { getTask } from "./API/Route";
const ProjectForm = ({
  formcome,
  isform,
  setIsform,
  updateProtject,
  setUpdateProtject,
  reload
}) => {
  const [lname, setLname] = useState("");
  const [lang, setLang] = useState([]);
  const [tasks,setTasks]=useState([]);
  const [newProject, setNewProject] = useState({
    Projectname: "",
    description: "",
    language: [],
    task:[]
  });
  let isEdit = Object.keys(updateProtject).length
  useEffect(()=>{
// console.log(updateProtject);
    setNewProject(updateProtject)
    
      setLang(updateProtject.language)
      if (updateProtject.task) {
    const taskIds = updateProtject.task.map((e) => e._id);
    setTasks(taskIds);
  }
},[updateProtject])
  //get task data
  const [taskData , setTaskData]= useState([])

   const getTaskData = async () => {
      const res = await getTask();
      setTaskData(res.data);
    };
    useEffect(() => {
      getTaskData();
    }, []);
  
  const langList = () => {
    if(lname.trim()==""){
      toast.error("Give Language")
      setLname("")
      return
    }
    let d = [...(Array.isArray(lang) ? lang : [])];
    d.push(lname);
    setLang(d);
    setLname("");
    console.log(lang);
    (() => {
      setNewProject((prev) => {
        return {
          ...prev,
          language: d,
        };
      });
    })();
  };
  const taskList= (e) => {
    
    let d = [...tasks];
    d.push(e);
    setTasks(d);
    console.log(tasks);
    (() => {
      setNewProject((prev) => {
        return {
          ...prev,
          task: d,
        };
      });
    })();
  };
  const removelang = (e) => {
    let d = lang.filter((i) => {
      return i !== e;
    });
    setLang(d);
    (() => {
      setNewProject((prev) => {
        return {
          ...prev,
          language: d,
        };
      });
    })();
  };

  const removeTasks = (e) => {
    let d = tasks.filter((i) => {
      return i !== e;
    });
    setTasks(d);
    (() => {
      setNewProject((prev) => {
        return {
          ...prev,
          task: d,
        };
      });
    })();
  };

const formBack =()=>{
   setNewProject({ Projectname: "",
    description: "",
    language: [],
    task:[]});
        setUpdateProtject({});
        setLang([])
        setTasks([])
        formcome()
}


//put function

  const updatestudentData=async ()=>{
try {
      const res = await updateproject(updateProtject._id, newProject);

      if (res.status === 200) {

        reload();
        formcome()
        console.log(studentListData);

        setNewProject({ Projectname: "",
    description: "",
    language: [],
    task:[]});
        setUpdateProtject({});
        setLang([])
        setTasks([])
        toast.success("Edited Successfully");
      }
    } catch (error) {
      console.log(error);
    }
  }

  // post function
  

  const submit = (e) => {
           e.preventDefault();
    const action = e.nativeEvent.submitter.value;
    console.log(action);
          console.log(action);
    if (action === "Add") {
       addPostData(newProject);

      
    } else if (action === "Edit") {
       updatestudentData();
    }
    
  };
  const handleInputChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setNewProject((prev) => ({
      
        ...prev,
        [name]: value,
      
    }));
  };

const addPostData = async (d) => {
  try {
    const res = await postProjectdata(d);
    if (res.status === 200) {
      reload();
      setIsform(!isform);
      toast.success("Added Successfully");

      setLname("");
      setLang([]);
      setNewProject({
        Projectname: "",
        description: "",
        language: [],
        task: []
      });
    } else {
      toast.error("Something went wrong");
    }
  } catch (error) {
    console.log("Add Project Error:", error);
    toast.error("Error adding project");
  }
};


  return (
    <div className="w-[100vw] h-[100vh] overflow-y-auto fixed top-0 bg-popup">
      <div>
        <Toaster position="top-center" reverseOrder={false} />
      </div>
      <div className=" bg-white shadow-card fixed top-[30px] min-h-fit left-[calc((100vw-600px)/2)] z-40 w-[600px] rounded-[10px] flex flex-col p-[20px] gap-[10px] h-fit ">
        <form
          onSubmit={submit}
          className="flex flex-col justify-center gap-[20px] items-center"
        >
          <div className="flex flex-col w-[90%] gap-[10px]">
            <label htmlFor="projectname">Project Name:</label>
            <input
              className="input-box border-[1px] h-[30px]  text-[15px] p-[10px] rounded-[5px] border-black outline-none"
              type="text"
              placeholder="Enter Project Name"
              required
              
              name="Projectname"
              value={newProject.Projectname}
              onChange={handleInputChange}
            />
          </div>
          <div className="flex flex-col w-[90%] gap-[10px]">
            <div className="flex flex-col w-[100%] gap-[10px]  ">
              <label htmlFor="language">Languages:</label>
              <div className="flex  w-[100%] justify-between">
                <input
                  className="input-box border-[1px] h-[30px]  text-[15px] p-[10px] w-[90%] rounded-[5px] border-black outline-none"
                  type="text"
                  name="language"
                  placeholder="Enter language"
                  value={lname}
                  onChange={(e) => setLname(e.target.value)}
                />
                <button
                  onClick={langList}
                  className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 transition cursor-pointer"
                >
                  <i className="fa-solid fa-plus"></i>
                </button>
              </div>
            </div>
            <div className="flex items-center w-[90%] overflow-x-auto gap-[5px] mx-auto">
            <div className="flex gap-[5px] min-w-fit">
              {lang?.map((e, i) => {
                return (
                  <div
                    className="bg-lime-300 w-fit p-[5px] rounded-[10px] flex items-center"
                    key={i + 1}
                  >
                    <p>{e}</p>
                    <i
                      onClick={() => removelang(e)}
                      className="fa-regular fa-circle-xmark cursor-pointer"
                    ></i>
                  </div>
                );
              })}
            </div>
            </div>
          </div>
          <div className="flex flex-col w-[90%] gap-[10px]">
            <label htmlFor="Description">Description:</label>
            <textarea
              placeholder="Project Description"
              required
              className="input-box border-[1px] h-[200px]  text-[15px] p-[10px] rounded-[5px] border-black outline-none"

              name="description"
              value={newProject.description}
              onChange={handleInputChange}
            ></textarea>

          </div>
            <div className="flex flex-col w-[90%] gap-[10px]">
            <label htmlFor="task">Tasks</label>
            <select 
            onChange={(e) => taskList(e.target.value)}
        >
              <option value="" >Give Task</option>
              {taskData.map((ele) => {
                return (
                  <option  value={ele._id} >{ele.Taskname}</option>
                  
                )
              })}
            </select>
            <div className="flex items-center w-[90%] overflow-x-auto gap-[5px] mx-auto">
              {tasks.map((e, i) => {
                return (
                  <div
                    className="bg-orange-300 min-w-fit  p-[5px] rounded-[10px] flex items-center  "
                    key={i + 1}
                  >
                    <p className="">{taskData.filter((ele)=>ele._id==e)[0]?.Taskname}</p>
                    <i
                      onClick={() => removeTasks(e)}
                      className="fa-regular fa-circle-xmark cursor-pointer"
                    ></i>
                  </div> 
                                  );
              })}
            </div>
 


          </div>
          <div className=" flex justify-center items-center gap-[350px]">
            <button
              onClick={formBack}
              className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 transition cursor-pointer"
            >
              Cancel
            </button>
            <button
              className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition cursor-pointer"
              value={!isEdit?"Add":"Edit"}
            >
             {!isEdit?"Add":"Edit"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProjectForm;
