import { FaUserDoctor } from "react-icons/fa6";
import { IoIosTime } from "react-icons/io";
import { MdDateRange } from "react-icons/md"
import { useRef, useState } from "react";
import html2canvas from "html2canvas-pro";
import jsPDF from "jspdf";
import { QRCodeSVG } from "qrcode.react";
import { FaPerson } from "react-icons/fa6";
const AppointmentTicket = ({ appointment, onClose }) => {
  const ticketRef = useRef(null);
  const [downloading, setDownloading] = useState(false);
  const [ticketDownloaded, setTicketDownloaded] = useState(false);

  if (!appointment) return null;

  const doctor = appointment.docData || {};
  const patient = appointment.userData || {};

  // Convert an address object or string into readable text
  const getAddress = (address) => {
    if (!address) return "Address not available";

    if (typeof address === "string") return address;

    return (
      [address.line1, address.line2].filter(Boolean).join(", ") ||
      "Address not available"
    );
  };

  // Convert date like 17_12_2026 into 17 Dec 2026
  const getAppointmentDate = (date) => {
    if (!date) return "Date not available";

    const parts = date.split("_");

    if (parts.length === 3) {
      const formattedDate = new Date(
        Number(parts[2]),
        Number(parts[1]) - 1,
        Number(parts[0]),
      );

      return formattedDate.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
    }

    return date;
  };

  const appointmentDate = getAppointmentDate(appointment.slotDate);

  const getBookedDate = (date) => {
    if (!date) return "Not available";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "Not available";

    return parsedDate.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const ticketNumber = `APT-${String(appointment._id || "")
    .slice(-8)
    .toUpperCase()}`;

  const paymentDone =
    appointment.payment === true ||
    String(appointment.payment).toLowerCase() === "paid";

  const handleDownload = async () => {
    if (!ticketRef.current) return;

    try {
      setDownloading(true);

      const canvas = await html2canvas(ticketRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#ffffff",
      });

      const image = canvas.toDataURL("image/jpeg", 1);

      const pdf = new jsPDF({
        orientation: "landscape",
        unit: "mm",
        format: "a4",
      });

      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();

      const imageWidth = pageWidth - 10;
      const imageHeight = (canvas.height * imageWidth) / canvas.width;

      const finalWidth =
        imageHeight > pageHeight - 10
          ? ((pageHeight - 10) * canvas.width) / canvas.height
          : imageWidth;

      const finalHeight = (canvas.height * finalWidth) / canvas.width;

      const x = (pageWidth - finalWidth) / 2;
      const y = (pageHeight - finalHeight) / 2;

      pdf.addImage(image, "JPEG", x, y, finalWidth, finalHeight);

      pdf.save(`Appointment-Ticket-${ticketNumber}.pdf`);
      setTicketDownloaded(true);
      onClose();
    } catch (error) {
      console.error("Ticket download error:", error);
      alert("Unable to download ticket. Please try again.");
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="w-full">
      {/* {!ticketDownloaded && ( */}
      <>
        {/* TICKET CONTENT - THIS PART WILL BE DOWNLOADED */}
        <div
          ref={ticketRef}
          className="relative mx-auto w-full max-w-6xl overflow-hidden rounded-[26px] bg-white shadow-xl"
        >
          {/* HEADER */}
          <div className="relative flex items-center justify-between overflow-hidden bg-linear-to-r from-orange-500 to-indigo-700  py-4 text-white sm:px-14">
            <div className="relative flex items-center">
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Prescripto
              </h1>
            </div>

            <div className="relative text-right">
              <h2 className="text-lg font-bold tracking-[3px] sm:text-xl">
                APPOINTMENT TICKET
              </h2>
              <p className="mt-1 text-sm tracking-wide text-indigo-100">
                Your booking details
              </p>
            </div>
          </div>

          {/* MAIN CONTENT */}
          <div className="grid grid-cols-1 md:grid-cols-[minmax(0,3fr)_minmax(230px,1fr)]">
            {/* LEFT SECTION */}
            <div className="flex flex-col justify-between border-b border-gray-100 md:border-b-0 md:border-r-2 md:border-dashed md:border-indigo-200">
              <div className="p-6 sm:p-10">
                {/* DOCTOR / DATE / TIME */}
                <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-gray-200 bg-white sm:grid-cols-3">
                  <div className="bg-indigo-50/50 p-6">
                    <p className="mb-3 flex items-center gap-2 text-xs font-bold tracking-widest text-gray-500">
                      <span className="text-xl text-indigo-500">
                        <FaUserDoctor />
                      </span>
                      DOCTOR
                    </p>

                    <h3 className="text-2xl font-bold text-slate-900">
                      {doctor.name || "Doctor"}
                    </h3>

                    <span className="mt-3 inline-block rounded-full bg-indigo-100 px-4 py-1.5 text-sm font-semibold text-indigo-600">
                      {doctor.speciality || "Specialist"}
                    </span>
                  </div>

                  <div className="border-t border-gray-200 p-6 sm:border-l sm:border-t-0">
                    <p className="mb-3 flex items-center gap-2 text-xs font-bold tracking-widest text-gray-500">
                      <span className="text-xl text-indigo-500">
                        <MdDateRange />
                      </span>
                      DATE
                    </p>

                    <h3 className="text-2xl font-bold text-slate-900">
                      {appointmentDate}
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                      {appointment.slotDate
                        ? (() => {
                            const parts = appointment.slotDate.split("_");
                            if (parts.length !== 3) return "";
                            return new Date(
                              Number(parts[2]),
                              Number(parts[1]) - 1,
                              Number(parts[0]),
                            ).toLocaleDateString("en-US", {
                              weekday: "long",
                            });
                          })()
                        : ""}
                    </p>
                  </div>

                  <div className="border-t border-gray-200 p-6 sm:border-l sm:border-t-0">
                    <p className="mb-3 flex items-center gap-2 text-xs font-bold tracking-widest text-gray-500">
                      <span className="text-xl text-indigo-500">
                        <IoIosTime />
                      </span>
                      TIME
                    </p>

                    <h3 className="text-2xl font-bold text-slate-900">
                      {appointment.slotTime || "Not available"}
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                      Please be on time
                    </p>
                  </div>
                </div>

                {/* PATIENT AND CLINIC DETAILS */}
                <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2">
                  <div>
                    <p className="mb-4 flex items-center gap-2 text-xs font-bold tracking-widest text-gray-500">
                      <span className="text-xl text-indigo-500"><FaPerson/></span>
                      PATIENT
                    </p>

                    <h3 className="text-xl font-bold text-slate-900">
                      {patient.name || "Patient"}
                    </h3>

                    <p className="mt-2 text-base text-gray-600">
                      {patient.phone || "Phone not available"}
                    </p>

                    <p className="mt-1 text-base text-gray-600">
                      {getAddress(patient.address)}
                    </p>
                  </div>

                  <div>
                    <p className="mb-4 flex items-center gap-2 text-xs font-bold tracking-widest text-gray-500">
                      CLINIC ADDRESS
                    </p>

                    <h3 className="text-xl font-bold text-slate-900">
                      {doctor.address?.line1 || "Clinic address"}
                    </h3>

                    <p className="mt-2 text-base text-gray-600">
                      {getAddress(doctor.address)}
                    </p>
                  </div>
                </div>

                {/* PAYMENT DETAILS */}
                <div className="mt-16 flex flex-col justify-between gap-5 rounded-2xl border border-gray-200 bg-indigo-50/40 p-6 sm:flex-row sm:items-center sm:px-8">
                  <div>
                    <p className="text-xs font-bold tracking-widest text-gray-500">
                      CONSULTATION FEE
                    </p>

                    <h2 className="mt-1 text-4xl font-bold text-slate-900">
                      ₹ {appointment.amount || 0}
                    </h2>
                  </div>

                  <div className="sm:text-right">
                    <p className="mb-3 text-xs font-bold tracking-widest text-gray-500">
                      PAYMENT STATUS
                    </p>

                    <span
                      className={`inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-bold tracking-wide ${
                        paymentDone
                          ? "border-green-200 bg-green-50 text-green-700"
                          : "border-orange-200 bg-orange-50 text-amber-700"
                      }`}
                    >
                      <span>●</span>
                      {paymentDone ? "PAYMENT COMPLETED" : "PAYMENT PENDING"}
                    </span>
                  </div>
                </div>
              </div>

              {/* BOTTOM NOTE */}
              <div className="flex gap-3 bg-indigo-50 px-8 py-6 text-sm leading-6 text-gray-600 sm:px-14">
                <span className="text-xl font-bold text-indigo-500">ⓘ</span>

                <p>
                  Please arrive 10 minutes early and carry a valid photo ID.
                  <br />
                  This ticket is valid only for the date and time shown above.
                </p>
              </div>
            </div>

            {/* RIGHT SECTION */}
            <div className="relative flex flex-col items-center justify-between px-6 py-10 text-center">
              {/* Ticket cut-out circles */}
              <div className="absolute -left-4.25 -top-4.25 hidden h-8.5 w-8.5 rounded-full bg-indigo-50 md:block" />
              <div className="absolute -bottom-4.25 -left-7.25 hidden h-8.5 w-8.5 rounded-full bg-indigo-50 md:block" />

              <div className="w-full space-y-10">
                <div>
                  <p className="text-xs font-bold tracking-widest text-gray-500">
                    TICKET NO.
                  </p>

                  <h3 className="mt-2 break-all text-xl font-bold text-slate-900">
                    {ticketNumber}
                  </h3>
                </div>

                <div>
                  <p className="text-xs font-bold tracking-widest text-gray-500">
                    BOOKED ON
                  </p>

                  <h3 className="mt-2 text-base font-semibold text-slate-800">
                    {getBookedDate(appointment.date)}
                  </h3>
                </div>

                <div>
                  <p className="text-xs font-bold tracking-widest text-gray-500">
                    STATUS
                  </p>

                  <span
                    className={`mt-3 inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold tracking-wide text-white ${
                      appointment.cancelled ? "bg-red-500" : "bg-indigo-500"
                    }`}
                  >
                    {appointment.cancelled ? "✕ CANCELLED" : "✓ CONFIRMED"}
                  </span>
                </div>
              </div>

              {/* QR CODE */}
              <div className="mt-10 flex flex-col items-center">
                <div className="rounded-2xl border border-gray-200 bg-white p-3">
                  <QRCodeSVG
                    value={String(appointment._id || ticketNumber)}
                    size={190}
                    level="H"
                    bgColor="#ffffff"
                    fgColor="#171a35"
                  />
                </div>

                <p className="mt-8 text-sm text-gray-500">
                  Scan at the clinic desk
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-center">
          <button
            onClick={handleDownload}
            disabled={downloading || ticketDownloaded}
            className={`flex items-center gap-3 rounded-xl px-8 py-4 text-base font-semibold text-white shadow-lg transition ${
              ticketDownloaded
                ? "bg-green-600 cursor-not-allowed"
                : "bg-indigo-600 shadow-indigo-200 hover:bg-indigo-700"
            } disabled:cursor-not-allowed disabled:opacity-80`}
          >
            {downloading ? (
              <>
                <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                Downloading...
              </>
            ) : ticketDownloaded ? (
              <>
                <span className="text-xl">✓</span>
                Downloaded
              </>
            ) : (
              <>
                <span className="text-xl">↓</span>
                Download Ticket
              </>
            )}
          </button>
        </div>
      </>
    </div>
  );
};

export default AppointmentTicket;
