import { useState, useEffect } from "react";
import { toast, Toaster } from "react-hot-toast";
import { Popconfirm } from "antd";
import {
  getTask,
  deleteTask,
  postTasktdata,
  updatetask,
} from "../src/API/Route.jsx";
import { useParams } from "react-router";

const cancel = (e) => {
  console.log(e);
  toast.error("Click on No");
};
const Task = () => {
  const [taskData, setTaskData] = useState([]);
  const [dataUpdate, setDataUpdate] = useState({
    Taskname: "",
    Description: "",
  });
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

  //update list

  const handleUpdatePost = (ele) => setUpdateApi(ele);
  let isempty = Object.keys(updateApi).length === 0;

  useEffect(() => {
    dataUpdate &&
      setDataUpdate({
        Taskname: updateApi.Taskname || "",
        Description: updateApi.Description || "",
      });
  }, [updateApi]);

  const updatestudentData = async () => {
    try {
      const res = await updatetask(updateApi._id, dataUpdate);

      if (res.status === 200) {
        // setStudentListData((prev) => {
        //   return prev.map((curElem) =>
        //     // console.log(curElem._id)

        //     curElem._id ===updateApi._id ? res.data : curElem
        //   );
        // });

        getTaskData();


        setDataUpdate({Taskname:"",Description:""});
        setUpdateApi({});
        toast.success("Edited Successfully");
      }
    } catch (error) {
      console.log(error);
    }
  };

  //add

  const addTaskData = async () => {
    for (const key in dataUpdate) {
      if (dataUpdate[key].trim() === "") {
        toast.error("Fill the Forms");
        return;
      }
    }
    const res = await postTasktdata(dataUpdate);
    if (res.status == 200) {
      setTaskData([...taskData, res.data]);
      console.log(taskData);
      toast.success("Added Successfully");

      setDataUpdate({ Taskname: "",  Description: "",});
    }
  };

  //   getdata
  const getTaskData = async () => {
    const res = await getTask();
    setTaskData(res.data);
  };
  useEffect(() => {
    getTaskData();
  }, []);

  // //   delete data
  const handleDeleteTask = async (id) => {
    try {
      const res = await deleteTask(id);
      if (res.status === 200) {
        const newUpdatesPosts = taskData.filter((currpost) => {
          return currpost._id !== id;
        });
        setTaskData(newUpdatesPosts);
        toast.success("Successfully Deleted");
      }
    } catch (error) {
      console.log(error);
    }
  };

  const submit = (e) => {
    e.preventDefault();
    console.log(dataUpdate );
    const action = e.nativeEvent.submitter.value;
    console.log(action);
    if (action === "Add") {
      addTaskData();
    } else if (action === "Edit") {
      updatestudentData();
    }
  };
  return (
    <>
      <div>
        <Toaster position="top-center" reverseOrder={false} />
      </div>
      <div className="w-[99vw] flex flex-col items-center p-[20px] gap-[30px]">
        <h1 className="font-bold text-[35px]">Tasks</h1>

        {/* form */}
        <form
          action=""
          className="flex gap-[20px] items-center"
          onSubmit={submit}
        >
          <div className="flex gap-[10px]">
            <label htmlFor="name">Task Name:</label>
            <input
              className="input-box border-[1px] h-[30px]  text-[15px] p-[10px] rounded-[5px] border-black outline-none"
              type="text"
              id="Taskname"
              name="Taskname"
              value={dataUpdate.Taskname}
              onChange={handleInputChange}
            />
          </div>
          <div className="flex gap-[10px]">
            <label htmlFor="email">Description:</label>
            <input
              className="input-box border-[1px] h-[30px]  text-[15px] p-[10px] rounded-[5px] border-black outline-none"
              type="text"
              id="Description"
              name="Description"
              value={dataUpdate.Description}
              onChange={handleInputChange}
            />
          </div>
          
          <button
            className="bg-lime-500 text-white px-3 py-1 rounded hover:bg-lime-600 transition cursor-pointer"
            id="button"
             value={isempty ? "Add" : "Edit"}
          >
            {isempty ? "Add" : "Edit"}
          </button>
        </form>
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
                Task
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
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {taskData.map((ele, i) => {
              return (
                <tr className="hover:bg-gray-50" key={ele._id}>
                  <td className="border border-gray-300 px-4 py-2">{i + 1} </td>
                  <td className="border border-gray-300 px-4 py-2">
                    {ele.Taskname}
                  </td>
                  <td className="border border-gray-300 px-4 py-2 maxw-[500px] ">
                    {ele.Description}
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
                      description="Are you sure to delete this task?"
                      onConfirm={() => handleDeleteTask(ele._id)}
                      onCancel={cancel}
                      okText="Yes"
                      cancelText="No"
                    >
                      <button className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition cursor-pointer">
                        Delete
                      </button>
                    </Popconfirm>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {!taskData.length ? (
          <h1 className="text-red-700 aling-center text-[20px]">
            There is no Data Found
          </h1>
        ) : null}
      </div>
    </>
  );
};

export default Task;
