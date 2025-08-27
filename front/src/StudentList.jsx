import { useState, useEffect } from "react";
import { toast, Toaster } from "react-hot-toast";
import { Popconfirm } from "antd";
import {
  getList,
  deletList,
  poststudentdata,
  updateData,
  getProject,
} from "../src/API/Route.jsx";
import { Link } from 'react-router'


const local = (e) => {
  localStorage.setItem("detail", JSON.stringify(e))


}
const StudentList = () => {
  const cancel = (e) => {
    console.log(e);
    toast.error("Click on No");
  };
  const [studentListData, setStudentListData] = useState([]);
  const [dataUpdate, setDataUpdate] = useState({
    roll: "",
    name: "",
    email: "",
    project: []
  });
  const [assignproject, setAssignproject] = useState([])

  const [updateApi, setUpdateApi] = useState({});
  // const params = useParams();
  // console.log(params);

  //update
  const handleInputChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setDataUpdate((prev) => {
      return {
        ...prev,
        [name]: value,
      };
    });
  };

  //
  const projectList = (id) => {
    const updatedList = [...assignproject, id];
    setAssignproject(updatedList);
    setDataUpdate((prev) => ({
      ...prev,
      project: updatedList,
    }));
    console.log(updatedList);

  };
  const removeProject = (e) => {
    let d = assignproject.filter((i) => i !== e);
    setAssignproject(d);
    (() => {
      setDataUpdate((prev) => {
        return {
          ...prev,
          project: d,
        };
      });
    })();
  };

  //update list
 
  const handleUpdatePost = (ele) => {
    setUpdateApi(ele);
    // console.log(updateApi);
    let id=[]

    ele.project.map((e)=>id.push(e._id))
    
    // console.log(id);
    
    setAssignproject(id)
  }
  let isempty = Object.keys(updateApi).length === 0;

  useEffect(() => {
    dataUpdate &&
      setDataUpdate({
        name: updateApi.name || "",
        roll: updateApi.roll || "",
        email: updateApi.email || "",
      });
  }, [updateApi]);
  // console.log(updateApi._id);

  const updatestudentData = async () => {
    try {
      const res = await updateData(updateApi._id, dataUpdate);

      if (res.status === 200) {

        getPostData();

        console.log(studentListData);

        setDataUpdate({ name: "", roll: "", email: "", project: [] });
        setUpdateApi({});
        setAssignproject([])
        toast.success("Edited Successfully");
      }
    } catch (error) {
      console.log(error);
    }
  };

  //add
  const addPostData = async () => {
    for (const key in dataUpdate) {
      if (typeof (dataUpdate[key]) == String && dataUpdate[key].trim() === "") {
        toast.error("Fill the Forms");
        return;
      }
    }
    const res = await poststudentdata(dataUpdate);
    if (res.status == 200) {
      getPostData()
      console.log(studentListData);
      toast.success("Added Successfully");

      setDataUpdate({ name: "", email: "", roll: "" });
      setAssignproject([])

    }
  };
  //project data
  const [projectData, setProjectData] = useState([])
  const getProjectData = async () => {
    const res = await getProject();
    setProjectData(res.data);
  };
  useEffect(() => {
    getProjectData();
  }, []);
  //   getdata
  const getPostData = async () => {
    const res = await getList();
    setStudentListData(res.data);
  };
  useEffect(() => {
    getPostData();

  }, []);

  //   delete data
  const handleDeletePost = async (id) => {
    try {
      const res = await deletList(id);
      if (res.status === 200) {
        const newUpdatesPosts = studentListData.filter((currpost) => {
          return currpost._id !== id;
        });
        setStudentListData(newUpdatesPosts);
        toast.success("Successfully Deleted");
      }
    } catch (error) {
      console.log(error);
    }
  };
  const submit = (e) => {
    e.preventDefault();
    const action = e.nativeEvent.submitter.value;
    console.log(action);
    if (action === "Add") {
      addPostData();
    } else if (action === "Edit") {
      updatestudentData();
    }
  };
  return (
    <div >
      <div>
        <Toaster position="top-center" reverseOrder={false} />
      </div>
      <div className="w-[99vw] flex flex-col items-center p-[20px] gap-[30px]">
        <h1 className="font-bold text-[35px]">Students</h1>
        {/* form */}
        <form
          action=""
          className="flex gap-[20px] items-center"
          onSubmit={submit}
        >
          <div className="flex gap-[10px]">
            <label htmlFor="name">Student Name:</label>
            <input
              className="input-box border-[1px] h-[30px]  text-[15px] p-[10px] rounded-[5px] border-black outline-none"
              type="text"
              id="fname"
              name="name"
              value={dataUpdate.name}
              onChange={handleInputChange}
            />
          </div>
          <div className="flex gap-[10px]">
            <label htmlFor="email">Student Email:</label>
            <input
              className="input-box border-[1px] h-[30px]  text-[15px] p-[10px] rounded-[5px] border-black outline-none"
              type="email"
              id="email"
              name="email"
              value={dataUpdate.email}
              onChange={handleInputChange}
            />
          </div>
          <div className="flex gap-[10px]">
            <label htmlFor="roll">Student Roll:</label>
            <input
              className="input-box border-[1px] h-[30px]  text-[15px] p-[10px] rounded-[5px] border-black outline-none"
              type="Number"
              id="roll"
              name="roll"
              min={1}
              value={dataUpdate.roll}
              onChange={handleInputChange}
            />
            <select onChange={(e) => projectList(e.target.value)
            }>
              <option value="" >Give Project</option>
              {projectData.map((ele) => {
                return (
                  <option key={ele._id} value={ele._id} >{ele.Projectname}</option>
                )
              })}
            </select>

          </div>
          <button
            className="bg-lime-500 text-white px-3 py-1 rounded hover:bg-lime-600 transition cursor-pointer"
            id="button"
            value={isempty ? "Add" : "Edit"}
          >
            {isempty ? "Add" : "Edit"}
          </button>
        </form>
        <div className="flex gap-[5px] items-center ">
          {assignproject.map((e, i) => {
            return (
              <div
                className="bg-blue-300 w-fit p-[5px] rounded-[10px] flex items-center"
                key={i + 1}
              >
                <p>{projectData.filter((ele)=>ele._id==e)[0].Projectname}</p>
                <i
                  onClick={() => removeProject(e)}
                  className="fa-regular fa-circle-xmark cursor-pointer"
                ></i>
              </div>
            );
          })}
        </div>
        {/* table */}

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
                Email
              </th>
              <th
                scope="col"
                className="border border-gray-300 px-4 py-2 text-left font-semibold"
              >
                Roll
              </th>
              <th
                scope="col"
                className="border border-gray-300 px-4 py-2 text-left font-semibold"
              >
                Project Count
              </th>
              <th
                scope="col"
                className="border border-gray-300 px-4 py-2 text-left font-semibold"
              >
                Action
              </th>
              <th
                scope="col"
                className="border border-gray-300 px-4 py-2 text-left font-semibold"
              >
                See more
              </th>
            </tr>
          </thead>
          <tbody>
            {studentListData.map((ele, i) => {
              return (
                <tr className="hover:bg-gray-50" key={ele._id}>
                  <td className="border border-gray-300 px-4 py-2">{i + 1} </td>
                  <td className="border border-gray-300 px-4 py-2">
                    {ele.name}
                  </td>
                  <td className="border border-gray-300 px-4 py-2">
                    {ele.email}
                  </td>
                  <td className="border border-gray-300 px-4 py-2">
                    {ele.roll}
                  </td>
                   <td className="border border-gray-300 px-4 py-2">
                    {ele.project.length}
                  </td>
                  <td className="border border-gray-300 px-4 py-2 space-x-2">
                    <button
                      onClick={() => handleUpdatePost(ele)}
                      className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 transition cursor-pointer"
                    >
                      Edit
                    </button>
                    <Popconfirm
                      title="Delete the task"
                      description="Are you sure to delete this student?"
                      onConfirm={() => handleDeletePost(ele._id)}
                      onCancel={cancel}
                      okText="Yes"
                      cancelText="No"
                    >
                      <button
                        className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition cursor-pointer"
                      >
                        Delete
                      </button>
                    </Popconfirm>
                  </td>
                  <td className=" flex justify-center text border border-gray-300 px-4 py-4">
                    <Link to={`/details`}><i onClick={() => local(ele)} className="fa-solid fa-up-right-from-square cursor-pointer"></i></Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {!studentListData.length ? (
          <h1 className="text-red-700 aling-center text-[20px]">
            There is no Data Found
          </h1>
        ) : null}
      </div>
    </div>
  );
};

export default StudentList;
