import { Link } from "react-router-dom";

function DashboardCard({
  title,
  description,
  icon,
  color,
  buttonText,
  link,
}) {
  return (
    <div
      className="bg-white rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 p-6 border-t-4"
      style={{ borderTopColor: color }}
    >
      <div
        className="w-16 h-16 rounded-full flex items-center justify-center text-white text-3xl mb-5"
        style={{ backgroundColor: color }}
      >
        {icon}
      </div>

      <h2 className="text-2xl font-bold text-gray-800">
        {title}
      </h2>

      <p className="text-gray-600 mt-3">
        {description}
      </p>

      <Link to={link}>
        <button
          className="mt-6 text-white px-5 py-3 rounded-lg font-semibold hover:opacity-90 transition"
          style={{ backgroundColor: color }}
        >
          {buttonText}
        </button>
      </Link>
    </div>
  );
}

export default DashboardCard;