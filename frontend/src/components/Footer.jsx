import {
  FaBriefcase,
  FaFacebook,
  FaLinkedin,
  FaGithub,
  FaInstagram,
  FaEnvelope,
  FaPhone,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-blue-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-8 py-10 grid md:grid-cols-4 gap-8">

        {/* Logo */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <FaBriefcase className="text-2xl" />
            <h2 className="text-2xl font-bold">AI Job Portal</h2>
          </div>

          <p className="text-gray-300">
            Find your dream job and connect with top recruiters across India.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Quick Links</h3>

          <ul className="space-y-2">
            <li>Home</li>
            <li>Jobs</li>
            <li>About</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Contact</h3>

          <p className="flex items-center gap-2 mb-2">
            <FaEnvelope />
            support@aijobportal.com
          </p>

          <p className="flex items-center gap-2">
            <FaPhone />
            +91 9876543210
          </p>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Follow Us</h3>

          <div className="flex gap-5 text-2xl">
            <FaFacebook className="hover:text-blue-400 cursor-pointer" />
            <FaLinkedin className="hover:text-blue-300 cursor-pointer" />
            <FaGithub className="hover:text-gray-300 cursor-pointer" />
            <FaInstagram className="hover:text-pink-400 cursor-pointer" />
          </div>
        </div>

      </div>

      <div className="border-t border-blue-700 py-4 text-center text-gray-300">
        © 2026 AI Job Portal. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;