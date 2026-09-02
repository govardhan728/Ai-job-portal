import {
  FaBuilding,
  FaMapMarkerAlt,
  FaMoneyBillWave,
  FaClock,
  FaHeart,
} from "react-icons/fa";

function JobCard({ title, company, location }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 hover:shadow-2xl hover:-translate-y-2 transition duration-300">

      {/* Top Section */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="bg-blue-100 p-3 rounded-full">
            <FaBuilding className="text-blue-700 text-xl" />
          </div>

          <div>
            <h3 className="text-xl font-bold text-gray-800">{title}</h3>
            <p className="text-gray-600">{company}</p>
          </div>
        </div>

        <span className="bg-green-100 text-green-700 text-sm font-semibold px-3 py-1 rounded-full">
          Full Time
        </span>
      </div>

      {/* Job Details */}
      <div className="mt-6 space-y-3">

        <p className="flex items-center gap-2 text-gray-600">
          <FaMapMarkerAlt className="text-red-500" />
          {location}
        </p>

        <p className="flex items-center gap-2 text-gray-600">
          <FaMoneyBillWave className="text-green-600" />
          ₹6 - ₹10 LPA
        </p>

        <p className="flex items-center gap-2 text-gray-600">
          <FaClock className="text-blue-600" />
          Posted 2 days ago
        </p>

      </div>

      {/* Buttons */}
      <div className="flex justify-between mt-6">

        <button className="bg-blue-700 text-white px-5 py-2 rounded-lg hover:bg-blue-800 transition">
          Apply Now
        </button>

        <button className="border border-red-400 text-red-500 px-4 py-2 rounded-lg hover:bg-red-500 hover:text-white transition">
          <FaHeart />
        </button>

      </div>
    </div>
  );
}

export default JobCard;