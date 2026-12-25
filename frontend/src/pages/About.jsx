import { assets } from "../assets/assets";

const About = () => {
  return (
    <div>
      <div className="text-center text-2xl pt-10 text-gray-500">
        <p>
          ABOUT <span className="font-semibold text-primary">US</span>
        </p>
      </div>
      <div className="my-10 flex flex-col md:flex-row gap-12">
        <img className="w-full md:max-w-90" src={assets.about_image} alt="" />
        <div className="flex flex-col justify-center gap-6 md:w-2/4 text-sm text-gray-600 text-justify">
          <p>
            <span className="text-primary">Prescripto</span> is a comprehensive healthcare management platform
            designed to bridge the gap between patients and trusted medical
            professionals. Our system streamlines the appointment booking
            process, allowing patients to easily find specialists, view
            availability, and schedule consultations in real-time.
          </p>
          <p>
            Your trusted healthcare partner for seamless doctor appointments.
            Prescripto connects patients with verified medical professionals,
            making quality healthcare accessible at your fingertips. From
            booking consultations to managing prescriptions, we're committed to
            your well-being every step of the way.
          </p>
          <b className="text-gray-800">OurVision</b>
          <p>
            To create a world where quality healthcare is accessible to
            everyone, eliminating barriers between patients and trusted medical
            professionals through seamless technology. We envision a future
            where every individual can take control of their health journey with
            confidence and ease.
          </p>
        </div>
      </div>
      <div className="text-xl my-4">
        <p className="text-gray-700 font-semibold">
          WHY CHOOSE <span className="text-primary" >  US</span>
        </p>
      </div>

        {/* lift upwards */}
      <div className="flex flex-col md:flex-row mb-20 gap-2 ">
        <div className="border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white hover:-translate-y-2 hover:shadow-xl transition-all duration-300 text-gray-600 cursor-pointer rounded-lg">
          <b>Efficiency:</b>
          <p>
            Streamlined appointment scheduling that fits into your bust
            lifestyle.
          </p>
        </div>
        <div className="border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white hover:-translate-y-2 hover:shadow-xl transition-all duration-300 text-gray-600 cursor-pointer rounded-lg">
          <b>Convenience:</b>
          <p>
            Access to a network of trusted healthcare professionals in your
            area.
          </p>
        </div>
        <div className="border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white hover:-translate-y-2 hover:shadow-xl transition-all duration-300 text-gray-600 cursor-pointer rounded-lg">
          <b>Personalization:</b>
          <p>
            Tailored recommendations and reminders to help you stay on top of
            your health.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
