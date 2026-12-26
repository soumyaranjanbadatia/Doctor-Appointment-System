import { Link, useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";
import { IoMdHome } from "react-icons/io";
import { FaPhoneAlt } from "react-icons/fa";
import { IoPersonSharp } from "react-icons/io5";
import { MdAdminPanelSettings } from "react-icons/md";

const Footer = () => {
  const adminUrl = "https://doctor-admin-puce.vercel.app/";
  const navigate = useNavigate();

  return (
    <div className="md:mx-10">
      {/* MAIN FOOTER */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[2.5fr_1fr_1fr_1.2fr] gap-10 lg:gap-8 my-10 mt-40 text-sm">
        {/* 1. PRESCRIPTO */}
        <div>
          <img className="mb-5 w-40" src={assets.logo} alt="Prescripto" />

          <p className="w-full md:w-5/6 text-gray-800 leading-6 text-justify">
            Your trusted healthcare partner for seamless doctor appointments.
            <span className="text-[#463EB8] font-semibold"> Prescripto </span>
            connects patients with verified medical professionals, making
            quality healthcare accessible at your fingertips. From booking
            consultations to managing prescriptions, we're committed to your
            well-being every step of the way.
          </p>
        </div>

        {/* 2. QUICK LINKS */}
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-6">
            QUICK LINKS
          </h3>

          <ul className="flex flex-col gap-3 text-sm">
            <li>
              <Link
              onClick={()=>{
                navigate("/");
                scrollTo(0,0)
              }}
                to="/"
                className="flex items-center gap-2 hover:text-primary transition-colors"
              >
                <IoMdHome className="text-lg text-primary" />
                <span>Home</span>
              </Link>
            </li>

            <li>
              <Link
                onClick={() => {
                  navigate("/contact");
                  scrollTo(0, 0);
                }}
                to="/contact"
                className="flex items-center gap-2 hover:text-primary transition-colors"
              >
                <FaPhoneAlt className="text-lg text-primary" />
                <span>Contact Us</span>
              </Link>
            </li>

            <li>
              <Link
                to="/about"
                onClick={() => {
                  navigate("/about");
                  scrollTo(0, 0);
                }}
                className="flex items-center gap-2 hover:text-primary transition-colors"
              >
                <IoPersonSharp className="text-primary" />
                <span>About Us</span>
              </Link>
            </li>
          </ul>
        </div>

        {/* 4. GET IN TOUCH */}
        {/* <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-6">
            GET IN TOUCH
          </h3>

          <ul className="flex flex-col gap-3 text-gray-600">
            <li>
              <a className="flex items-center gap-2 hover:text-primary transition-colors">
                <FaPhoneAlt className="text-lg text-primary" />
                <span>8973758034</span>
              </a>
            </li>

            <li>
              <a
                href="mailto:prescripto@gmail.com"
                className="flex items-center gap-2 hover:text-primary transition-colors"
              >
                <MdOutlineMail className="text-lg text-primary" />
                <span>prescripto@gmail.com</span>
              </a>
            </li>
          </ul>
        </div> */}

        {/* 3. ADMINISTRATION */}

        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-6">
            ADMINISTRATION
          </h3>

          <a
            href={adminUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-gray-600 hover:text-primary transition-colors"
          >
            <MdAdminPanelSettings className="text-xl text-primary" />
            <span>Admin and Doctor Login</span>
          </a>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div>
        <hr />
        <p className="py-5 text-sm text-center">
          © 2026 Prescripto. All rights reserved. Made with ❤️ for better
          healthcare.
        </p>
      </div>
    </div>
  );
};

export default Footer;
