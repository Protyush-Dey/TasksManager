import "./App.css";
import StudentList from "./StudentList.jsx";
import Project from "./Project.jsx";
import Home from "./Home.jsx";
import { Route, Routes } from "react-router";
import Navbar from "./Navbar.jsx";
import Task from "./Task.jsx";
import Detail from "./Detail.jsx";
import { useState } from "react";
import Four0Four from "./Four0Four.jsx";
function App() {
  const [messageFromChild, setMessageFromChild] = useState('');



  return (
    
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path={`/details`} element={<Detail />} />

        <Route element={<Navbar />}>
          <Route path="/studentlist" element={<StudentList/>} />
          <Route path="/*" element={<Four0Four/>} />
          <Route path="/project" element={<Project />} />
          <Route path="/task" element={<Task />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
