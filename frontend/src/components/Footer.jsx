import { Link } from "react-router-dom";
import { assets } from "../assets/assets";
import { IoMdHome } from "react-icons/io";
import { MdPersonSearch } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
import { IoPersonSharp } from "react-icons/io5";
import { MdOutlineMail } from "react-icons/md";

const Footer = () => {
  return (
    <div className="md:mx-10">
      <div className="flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm">
        {/* //todo:--------left section--------- */}
        <div>
          <img className="mb-5 w-40" src={assets.logo} alt="" />
          <p className="w-full md:w-2/3 text-gray-800 leading-6 text-justify ">
            Your trusted healthcare partner for seamless doctor appointments.
            <span className="text-[#463EB8] font-semibold">
              Prescripto
            </span>{" "}
            connects patients with verified medical professionals, making
            quality healthcare accessible at your fingertips. From booking
            consultations to managing prescriptions, we're committed to your
            well-being every step of the way.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-6">
            QUICK LINKS
          </h3>

          <ul className="flex flex-col gap-2 text-sm">
            <li>
              <Link
                to="/"
                className="flex items-center gap-2 hover:text-primary transition-colors"
              >
                <IoMdHome className="text-lg text-primary" />
                <span>Home</span>
              </Link>
            </li>

            <li>
              <Link
                to="/"
                className="flex items-center gap-2 hover:text-primary transition-colors"
              >
                <MdPersonSearch className="text-lg text-primary" />
                <span> Find Doctors</span>
              </Link>
            </li>

            <li>
              <Link
                to="/"
                className="flex items-center gap-2 hover:text-primary transition-colors"
              >
                <IoPersonSharp className=" text-primary" />
                <span> About Us</span>
              </Link>
            </li>
{/* 
            <li>
              <Link
                to="/"
                className="flex items-center gap-2 hover:text-primary transition-colors"
              >
                <FaPhoneAlt className="text-lg text-primary" />
                <span> Contact Us</span>
              </Link>
            </li> */}
          </ul>
        </div>

        {/* //todo:--------right section--------- */}
        <div>
          <p className="text-xl font-medium mb-5">GET IN TOUCH</p>
          <ul className="flex flex-col gap-2 text-gray-600">
            {/* <li>983763627</li>
            <li>johndoe@gmail.com</li> */}
            <Link
              to="/"
              className="flex items-center gap-2 hover:text-primary transition-colors"
            >
              <FaPhoneAlt className="text-lg text-primary" />
              <span>8973758034</span>
            </Link>
              <Link
              to="/"
              className="flex items-center gap-2 hover:text-primary transition-colors"
            >
              <MdOutlineMail className="text-lg text-primary" />
              <span>prescripto@gmail.com</span>
            </Link>
          </ul>
        </div>
      </div>
      {/* //todo:--------copyright text------- */}
      <div>
        <hr />
        <p className=" py-5 text-sm text-center">
          © 2026 Prescripto. All rights reserved. Made with ❤️ for better
          healthcare.
        </p>
      </div>
    </div>
  );
};

export default Footer;

// import { Link } from "react-router-dom";
// import { assets } from "../assets/assets";

// const Footer = () => {
//   return (
//     <footer className="mt-24 bg-[#f8faff] text-gray-600">

//       <div className="md:mx-10 px-5 md:px-0 pt-14 pb-10">

//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1.3fr] gap-12">

//           {/* Brand Section */}
//           <div>
//             <img
//               className="mb-5 w-40"
//               src={assets.logo}
//               alt="Prescripto Logo"
//             />

//             <p className="max-w-md text-sm leading-7 text-gray-500">
//               Your trusted healthcare partner for seamless doctor
//               appointments. Prescripto connects you with verified
//               medical professionals, making quality healthcare
//               accessible, convenient, and reliable.
//             </p>

//             <p className="mt-5 text-sm font-medium text-primary">
//               Your health, our priority. ❤️
//             </p>
//           </div>

//           {/* Quick Links */}
//           <div>
//             <h3 className="text-lg font-semibold text-gray-800 mb-6">
//               QUICK LINKS
//             </h3>

//             <ul className="flex flex-col gap-4 text-sm">
//               <li>
//                 <Link to="/" className="hover:text-primary transition-colors">
//                   Home
//                 </Link>
//               </li>

//               <li>
//                 <Link to="/doctors" className="hover:text-primary transition-colors">
//                   Find Doctors
//                 </Link>
//               </li>

//               <li>
//                 <Link to="/about" className="hover:text-primary transition-colors">
//                   About Us
//                 </Link>
//               </li>

//               <li>
//                 <Link to="/contact" className="hover:text-primary transition-colors">
//                   Contact Us
//                 </Link>
//               </li>
//             </ul>
//           </div>

//           {/* Patient Services */}
//           <div>
//             <h3 className="text-lg font-semibold text-gray-800 mb-6">
//               PATIENT SERVICES
//             </h3>

//             <ul className="flex flex-col gap-4 text-sm">
//               <li>
//                 <Link to="/doctors" className="hover:text-primary transition-colors">
//                   Book an Appointment
//                 </Link>
//               </li>

//               <li>
//                 <Link to="/my-appointments" className="hover:text-primary transition-colors">
//                   My Appointments
//                 </Link>
//               </li>

//               <li>
//                 <Link to="/my-profile" className="hover:text-primary transition-colors">
//                   My Profile
//                 </Link>
//               </li>

//               <li>
//                 <Link to="/login" className="hover:text-primary transition-colors">
//                   Patient Login
//                 </Link>
//               </li>
//             </ul>
//           </div>

//           {/* Contact Section */}
//           <div>
//             <h3 className="text-lg font-semibold text-gray-800 mb-6">
//               GET IN TOUCH
//             </h3>

//             <ul className="flex flex-col gap-4 text-sm">
//               <li>
//                 <p className="font-medium text-gray-800">Phone</p>
//                 <a href="tel:983763627" className="hover:text-primary">
//                   983763627
//                 </a>
//               </li>

//               <li>
//                 <p className="font-medium text-gray-800">Email</p>
//                 <a
//                   href="mailto:johndoe@gmail.com"
//                   className="hover:text-primary"
//                 >
//                   johndoe@gmail.com
//                 </a>
//               </li>

//               <li>
//                 <p className="font-medium text-gray-800">Availability</p>
//                 <p>Monday – Saturday</p>
//                 <p>9:00 AM – 6:00 PM</p>
//               </li>
//             </ul>
//           </div>

//         </div>

//         {/* Bottom Section */}
//         <div className="mt-12 border-t border-gray-200 pt-6">
//           <div className="flex flex-col md:flex-row items-center justify-between gap-4">

//             <p className="text-xs text-center md:text-left text-gray-500">
//               © {new Date().getFullYear()} Prescripto. All rights reserved.
//             </p>

//             <p className="text-xs text-gray-500 text-center">
//               Made with ❤️ for better healthcare.
//             </p>

//           </div>
//         </div>

//       </div>
//     </footer>
//   );
// };

// export default Footer;
