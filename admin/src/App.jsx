import { useContext } from "react";
import Login from "./pages/Login";
import { ToastContainer } from "react-toastify";
import { AdminContext } from "./context/AdminContext";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import { Route, Routes } from "react-router-dom";
import DashBoard from "./pages/Admin/DashBoard";
import AllAppointments from "./pages/Admin/AllAppointments";
import AddDoctor from "./pages/Admin/AddDoctor";
import DoctorsList from "./pages/Admin/DoctorsList";
import { DoctorContext } from "./context/DoctorContext";
import DoctorProfile from "./pages/Doctor/DoctorProfile";
import DoctorDashboard from "./pages/Doctor/DoctorDashboard";
import DoctorAppointments from "./pages/Doctor/DoctorAppointments";

const App = () => {
  const { aToken } = useContext(AdminContext);
  const { dToken } = useContext(DoctorContext);

  return aToken || dToken ? (
    <div className="min-h-screen w-full bg-[#F8F9FD]">
      <ToastContainer />
      <Navbar />
      <div className="flex items-start">
        <Sidebar />
        <Routes>
          {/* ADMIN ROUTES */}
          <Route path="/" element={<></>} />
          <Route path="/admin-dashboard" element={<DashBoard />} />
          <Route path="/all-appointments" element={<AllAppointments />} />
          <Route path="/add-doctor" element={<AddDoctor />} />
          <Route path="/doctor-list" element={<DoctorsList />} />

          {/* DOCTOR ROUTES */}
          <Route path="/doctor-profile" element={<DoctorProfile />} />
          <Route path="/doctor-dashboard" element={<DoctorDashboard />} />
          <Route path="/doctor-appointments" element={<DoctorAppointments />} />
        </Routes>
      </div>
    </div>
  ) : (
    <>
      <Login />
      <ToastContainer />
    </>
  );
};

export default App;


// Responsive starts here


// import { useContext } from "react";
// import Login from "./pages/Login";
// import { ToastContainer } from "react-toastify";
// import { AdminContext } from "./context/AdminContext";
// import Navbar from "./components/Navbar";
// import Sidebar from "./components/Sidebar";
// import { Route, Routes } from "react-router-dom";
// import DashBoard from "./pages/Admin/DashBoard";
// import AllAppointments from "./pages/Admin/AllAppointments";
// import AddDoctor from "./pages/Admin/AddDoctor";
// import DoctorsList from "./pages/Admin/DoctorsList";
// import { DoctorContext } from "./context/DoctorContext";
// import DoctorProfile from "./pages/Doctor/DoctorProfile";
// import DoctorDashboard from "./pages/Doctor/DoctorDashboard";
// import DoctorAppointments from "./pages/Doctor/DoctorAppointments";

// const App = () => {
//   const { aToken } = useContext(AdminContext);
//   const { dToken } = useContext(DoctorContext);

//   return aToken || dToken ? (
//     <div className="min-h-screen w-full bg-[#F8F9FD]">
//       <ToastContainer />

//       <Navbar />

//       <div className="flex w-full items-start">
//         <Sidebar />

//         <main className="min-w-0 w-full flex-1">
//           <Routes>
//             {/* ADMIN ROUTES */}
//             <Route path="/" element={<></>} />
//             <Route path="/admin-dashboard" element={<DashBoard />} />
//             <Route path="/all-appointments" element={<AllAppointments />} />
//             <Route path="/add-doctor" element={<AddDoctor />} />
//             <Route path="/doctor-list" element={<DoctorsList />} />

//             {/* DOCTOR ROUTES */}
//             <Route path="/doctor-profile" element={<DoctorProfile />} />
//             <Route path="/doctor-dashboard" element={<DoctorDashboard />} />
//             <Route path="/doctor-appointments" element={<DoctorAppointments />} />
//           </Routes>
//         </main>
//       </div>
//     </div>
//   ) : (
//     <>
//       <Login />
//       <ToastContainer />
//     </>
//   );
// };

// export default App;
