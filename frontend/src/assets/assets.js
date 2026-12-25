import appointment_img from "./appointment_img.png";
import header_img from "./header_img.png";
import group_profiles from "./group_profiles.png";
import profile_pic from "./profile_pic.png";
import contact_image from "./contact_image.png";
import about_image from "./about_image.png";
import logo from "./logo.svg";
import dropdown_icon from "./dropdown_icon.svg";
import menu_icon from "./menu_icon.svg";
import cross_icon from "./cross_icon.png";
import chats_icon from "./chats_icon.svg";
import verified_icon from "./verified_icon.svg";
import arrow_icon from "./arrow_icon.svg";
import info_icon from "./info_icon.svg";
import upload_icon from "./upload_icon.png";
import stripe_logo from "./stripe_logo.png";
import razorpay_logo from "./razorpay_logo.png";
import doc1 from "./doc1.png";
import doc2 from "./doc2.png";
import doc3 from "./doc3.png";
import doc4 from "./doc4.png";
import doc5 from "./doc5.png";
import doc6 from "./doc6.png";
import doc7 from "./doc7.png";
import doc8 from "./doc8.png";
import doc9 from "./doc9.png";
import doc10 from "./doc10.png";
import doc11 from "./doc11.png";
import doc12 from "./doc12.png";
import doc13 from "./doc13.png";
import doc14 from "./doc14.png";
import doc15 from "./doc15.png";
import doc16 from "./doc16.png";
import Dermatologist from "./Dermatologist.svg";
import Gastroenterologist from "./Gastroenterologist.svg";
import General_physician from "./General_physician.svg";
import Gynecologist from "./Gynecologist.svg";
import Neurologist from "./Neurologist.svg";
import Pediatricians from "./Pediatricians.svg";

export const assets = {
  appointment_img,
  header_img,
  group_profiles,
  logo,
  chats_icon,
  verified_icon,
  info_icon,
  profile_pic,
  arrow_icon,
  contact_image,
  about_image,
  menu_icon,
  cross_icon,
  dropdown_icon,
  upload_icon,
  stripe_logo,
  razorpay_logo,
};

export const specialityData = [
  {
    speciality: "General physician",
    image: General_physician,
  },
  {
    speciality: "Gynecologist",
    image: Gynecologist,
  },
  {
    speciality: "Dermatologist",
    image: Dermatologist,
  },
  {
    speciality: "Pediatricians",
    image: Pediatricians,
  },
  {
    speciality: "Neurologist",
    image: Neurologist,
  },
  {
    speciality: "Gastroenterologist",
    image: Gastroenterologist,
  },
];

export const doctors = [
  {
    _id: "doc1",
    name: "Dr. Richard James",
    image: doc1,
    speciality: "General physician",
    degree: "MBBS",
    experience: "4 Years",
    about:
      " Dr. Richard James is a dedicated General Physician with 4 years of clinical experience. He specializes in diagnosing and managing a wide range of acute and chronic illnesses, with a strong focus on holistic patient care. His approach emphasizes preventive healthcare, lifestyle modifications, and evidence-based treatment to ensure optimal health outcomes for patients of all ages.",
    fees: 50,
    address: {
      line1: "17th Cross, Richmond",
      line2: "Circle, Ring Road, London",
    },
  },
  {
    _id: "doc2",
    name: "Dr. Emily Larson",
    image: doc2,
    speciality: "Gynecologist",
    degree: "MBBS",
    experience: "3 Years",
    about:
      "Dr. Emily Larson is a compassionate Gynecologist with 3 years of experience in women's reproductive health. She provides comprehensive care including routine gynecological exams, prenatal and postnatal care, family planning, and management of menstrual disorders. She is dedicated to creating a comfortable and supportive environment for women at every stage of life. ",
    fees: 60,
    address: {
      line1: "27th Cross, Richmond",
      line2: "Circle, Ring Road, London",
    },
  },
  {
    _id: "doc3",
    name: "Dr. Sarah Patel",
    image: doc3,
    speciality: "Dermatologist",
    degree: "MBBS",
    experience: "1 Years",
    about:
      " Dr. Sarah Patel is a skilled Dermatologist with 1 year of experience in diagnosing and treating skin, hair, and nail conditions. She specializes in acne management, eczema, psoriasis, skin infections, and cosmetic dermatology. She believes in personalized treatment plans combining medical expertise with advanced skincare solutions.",
    fees: 30,
    address: {
      line1: "37th Cross, Richmond",
      line2: "Circle, Ring Road, London",
    },
  },
  {
    _id: "doc4",
    name: "Dr. Christopher Lee",
    image: doc4,
    speciality: "Pediatricians",
    degree: "MBBS",
    experience: "2 Years",
    about:
      "Dr. Christopher Lee is a caring Pediatrician with 2 years of experience dedicated to the health and well-being of children from infancy through adolescence. He provides routine check-ups, vaccinations, developmental screenings, and treatment for common childhood illnesses. He is committed to partnering with parents to ensure every child grows up healthy and strong.",
    fees: 40,
    address: {
      line1: "47th Cross, Richmond",
      line2: "Circle, Ring Road, London",
    },
  },
  {
    _id: "doc5",
    name: "Dr. Jennifer Garcia",
    image: doc5,
    speciality: "Neurologist",
    degree: "MBBS",
    experience: "4 Years",
    about:
      "Dr. Jennifer Garcia is an experienced Neurologist with 4 years of expertise in diagnosing and treating disorders of the nervous system. She specializes in headache management, epilepsy, stroke, Parkinson's disease, and multiple sclerosis. She is dedicated to providing comprehensive neurological care with a focus on improving patients' quality of life.",
    fees: 50,
    address: {
      line1: "57th Cross, Richmond",
      line2: "Circle, Ring Road, London",
    },
  },
  {
    _id: "doc6",
    name: "Dr. Andrew Williams",
    image: doc6,
    speciality: "Neurologist",
    degree: "MBBS",
    experience: "4 Years",
    about:
      "Dr. Andrew Williams is a dedicated Neurologist with 4 years of clinical experience in managing complex neurological conditions. He has a special interest in neurodegenerative diseases, movement disorders, and neuro-rehabilitation. He combines cutting-edge diagnostic tools with compassionate patient care to achieve the best possible outcomes.",
    fees: 50,
    address: {
      line1: "57th Cross, Richmond",
      line2: "Circle, Ring Road, London",
    },
  },
  {
    _id: "doc7",
    name: "Dr. Christopher Davis",
    image: doc7,
    speciality: "General physician",
    degree: "MBBS",
    experience: "4 Years",
    about:
      "Dr. Christopher Davis is a trusted General Physician with 4 years of experience in providing comprehensive primary care. He specializes in managing chronic conditions like diabetes, hypertension, and respiratory disorders, while also focusing on preventive medicine and health screenings. He believes in building long-term patient relationships based on trust and evidence-based medicine. ",
    fees: 50,
    address: {
      line1: "17th Cross, Richmond",
      line2: "Circle, Ring Road, London",
    },
  },
  {
    _id: "doc8",
    name: "Dr. Timothy White",
    image: doc8,
    speciality: "Gynecologist",
    degree: "MBBS",
    experience: "3 Years",
    about:
      "Dr. Timothy White is a knowledgeable Gynecologist with 3 years of experience in women's health. He offers expert care in obstetrics, gynecological surgeries, menopause management, and fertility counseling. He is passionate about empowering women through education and personalized healthcare solutions.",
    fees: 60,
    address: {
      line1: "27th Cross, Richmond",
      line2: "Circle, Ring Road, London",
    },
  },
  {
    _id: "doc9",
    name: "Dr. Ava Mitchell",
    image: doc9,
    speciality: "Dermatologist",
    degree: "MBBS",
    experience: "1 Years",
    about:
      "Dr. Ava Mitchell is a passionate Dermatologist with 1 year of experience in clinical and aesthetic dermatology. She treats a wide range of skin conditions including acne, pigmentation disorders, and allergic skin reactions. She is committed to helping patients achieve healthy, radiant skin through evidence-based treatments and lifestyle guidance. ",
    fees: 30,
    address: {
      line1: "37th Cross, Richmond",
      line2: "Circle, Ring Road, London",
    },
  },
  {
    _id: "doc10",
    name: "Dr. Jeffrey King",
    image: doc10,
    speciality: "Pediatricians",
    degree: "MBBS",
    experience: "2 Years",
    about:
      "Dr. Jeffrey King is a warm and approachable Pediatrician with 2 years of experience in child healthcare. He provides comprehensive pediatric services including newborn care, growth monitoring, nutritional guidance, and management of acute and chronic childhood conditions. He is devoted to making every child's healthcare journey a positive experience.",
    fees: 40,
    address: {
      line1: "47th Cross, Richmond",
      line2: "Circle, Ring Road, London",
    },
  },
  {
    _id: "doc11",
    name: "Dr. Zoe Kelly",
    image: doc11,
    speciality: "Neurologist",
    degree: "MBBS",
    experience: "4 Years",
    about:
      "Dr. Zoe Kelly is a highly skilled Neurologist with 4 years of expertise in treating neurological disorders. Her areas of focus include migraine therapy, seizure management, and cognitive disorders like dementia. She emphasizes early diagnosis and multidisciplinary approaches to enhance patient well-being.",
    fees: 50,
    address: {
      line1: "57th Cross, Richmond",
      line2: "Circle, Ring Road, London",
    },
  },
  {
    _id: "doc12",
    name: "Dr. Patrick Harris",
    image: doc12,
    speciality: "Neurologist",
    degree: "MBBS",
    experience: "4 Years",
    about:
      "Dr. Patrick Harris is a proficient Neurologist with 4 years of experience in diagnosing and managing neurological conditions. He specializes in stroke care, neurophysiology, and nerve disorders. He is committed to providing patient-centered care with a focus on rehabilitation and long-term neurological health.",
    fees: 50,
    address: {
      line1: "57th Cross, Richmond",
      line2: "Circle, Ring Road, London",
    },
  },
  {
    _id: "doc13",
    name: "Dr. Chloe Evans",
    image: doc13,
    speciality: "General physician",
    degree: "MBBS",
    experience: "4 Years",
    about:
      "Dr. Chloe Evans is a dedicated General Physician with 4 years of experience in delivering holistic primary care. She excels in managing a wide spectrum of conditions including cardiovascular health, respiratory illnesses, and infectious diseases. She is passionate about preventive medicine and patient education for healthier communities.",
    fees: 50,
    address: {
      line1: "17th Cross, Richmond",
      line2: "Circle, Ring Road, London",
    },
  },
  {
    _id: "doc14",
    name: "Dr. Ryan Martinez",
    image: doc14,
    speciality: "Gynecologist",
    degree: "MBBS",
    experience: "3 Years",
    about:
      "Dr. Ryan Martinez is an empathetic Gynecologist with 3 years of experience in providing comprehensive reproductive healthcare. His expertise includes high-risk pregnancy care, laparoscopic surgeries, and management of polycystic ovary syndrome (PCOS). He is dedicated to delivering compassionate and confidential care to all his patients.",
    fees: 60,
    address: {
      line1: "27th Cross, Richmond",
      line2: "Circle, Ring Road, London",
    },
  },
  {
    _id: "doc15",
    name: "Dr. Amelia Hill",
    image: doc15,
    speciality: "Dermatologist",
    degree: "MBBS",
    experience: "1 Years",
    about:
      "Dr. Amelia Hill is a skilled Dermatologist with 1 year of experience in diagnosing and managing skin disorders. She provides expert care for conditions such as psoriasis, fungal infections, and skin allergies, along with cosmetic procedures like chemical peels and PRP therapy. She is committed to helping patients feel confident in their skin.",
    fees: 30,
    address: {
      line1: "37th Cross, Richmond",
      line2: "Circle, Ring Road, London",
    },
  },
  {
    _id: "doc16",
    name: "Dr. Marcus Webb",
    image: doc16,
    speciality: "Gynecologist",
    degree: "MD, DM ",
    experience: "9 Years",
    about:
      "Dr. Marcus Webb is a highly experienced Cardiologist with 9 years of expertise in diagnosing and treating heart conditions. He specializes in interventional cardiology, hypertension management, and preventive cardiac care. Dr. Webb is known for his patient-centered approach and has successfully performed numerous angioplasties and pacemaker implantations. He is dedicated to improving heart health through cutting-edge treatments and lifestyle guidance.",
    fees: 120,
    address: {
      line1: "12th Main, Indiranagar",
      line2: "Stage 2, Near Metro Station, London",
    },
  },
];
