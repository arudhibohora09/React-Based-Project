import React from "react";
import { useParams } from "react-router-dom";

function Contact() {
  const { userid } = useParams();

  return (
    <div className="bg-gray-50 min-h-screen px-6 sm:px-16 py-10">
      {/* CEO Section */}
      <section className="text-center mb-12">
        <img
          src="https://scontent.fktm19-1.fna.fbcdn.net/v/t39.30808-6/534385104_24697485303208955_7971556380182844093_n.jpg?stp=dst-jpg_p526x296_tt6&_nc_cat=105&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=efCPo4EGYOwQ7kNvwFWyk7Z&_nc_oc=AdmG9sAYyxzyFugPnUJp-Bf5hkOkh_IL6kpMZuqOHcfgyVYEO3AuZ7TS9jDzRxhze4vuPEQApFqOkv9v0f89gZRt&_nc_zt=23&_nc_ht=scontent.fktm19-1.fna&_nc_gid=8-JZR_iZL-9WDBBZTmmauw&oh=00_AfZtUFxs6K-aa19LwXOAE48sF-m8NCiXWHVdSwt9Ts1KsA&oe=68D3EC29"
          alt="CEO"
          className="mx-auto w-32 h-32 rounded-full shadow-lg"
        />
        <h2 className="mt-4 text-2xl font-semibold text-teal-600">
          A Message from Our CEO
        </h2>
        <p className="mt-2 text-orange-700 max-w-2xl mx-auto">
          "At Ankur The Sprouts Preschool, we believe every child is a seed full
          of potential 🌱. With love, care, and joyful learning, we nurture them
          into confident individuals ready to blossom in life."
        </p>
      </section>

      {/* Contact + Map + Form */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Contact Details + Map (Left) */}
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-lg p-6 space-y-4 text-left">
            <h3 className="text-xl font-semibold text-teal-600">Contact Us</h3>

            {/* Location */}
            <div className="flex items-center space-x-2 text-gray-700">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 20 20"
              >
                <path
                  fill="#332f86ff"
                  d="M10 20S3 10.87 3 7a7 7 0 1 1 14 0c0 3.87-7 13-7 13zm0-11a2 2 0 1 0 0-4a2 2 0 0 0 0 4z"
                />
              </svg>
              <span>Kathmandu, Nepal</span>
            </div>

            {/* Phone */}
            <div className="flex items-center space-x-2 text-gray-700">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 42 42"
              >
                <path
                  fill="#c13131ff"
                  d="M15.562 20.766c-1.328-1.922-2.118-4.241-2.281-4.438c1.945-1.356 5.749-3.06 5.962-5.505c.271-3.159-5.081-9.763-6.107-9.823c-2.808.03-7.947 4.782-8.556 6.218c-1.132 2.969-.571 5.732 1.375 9.732c2.478 5.95 11.682 17.237 16.947 20.78c3.484 2.674 6.029 3.724 9.068 3.09c1.413-.268 6.516-4.455 7.027-7.286c.125-1.05-5.807-8.011-8.875-8.287c-2.382-.22-4.666 3.346-6.303 5.089c-.163-.208-1.559-1.297-3.057-3.021c-1.95-2.049-3.762-4.456-5.2-6.549z"
                />
              </svg>
              <span>+977-00000000</span>
            </div>

            {/* Email */}
            <div className="flex items-center space-x-2 text-gray-700">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 42 42"
              >
                <path
                  fill="#4a571aff"
                  d="M40.5 31.5v-18S22.3 26.2 20.53 26.859C18.79 26.23.5 13.5.5 13.5v18c0 2.5.53 3 3 3h34c2.529 0 3-.439 3-3zm-.029-21.529c0-1.821-.531-2.471-2.971-2.471h-34c-2.51 0-3 .78-3 2.6l.03.28s18.069 12.44 20 13.12c2.04-.79 19.97-13.4 19.97-13.4l-.029-.129z"
                />
              </svg>
              <span>info@ankurthesproutspreschool</span>
            </div>
          </div>

          {/* Google Map */}
          <div className="rounded-lg overflow-hidden shadow-lg">
            <iframe
              title="Ankur Preschool Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.317024774289!2d85.3240!3d27.7172!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb190d2f4e8b7b%3A0x2e7a9b8f12345678!2sKathmandu!5e0!3m2!1sen!2snp!4v1695112345678"
              width="100%"
              height="250"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>

        {/* Form (Right) */}
        <div className="bg-white rounded-lg shadow-lg p-6 text-left">
          <h3 className="text-xl font-semibold text-teal-600 mb-4">
            Apply for a Visit
          </h3>
          <form className="space-y-4">
            <input
              type="text"
              placeholder="Full Name"
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
            <input
              type="email"
              placeholder="Email Address"
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
            <input
              type="tel"
              placeholder="Phone Number"
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
            />

            {/* Dropdown for Grade */}
            <div>
              <label className="block text-gray-700 mb-1">
                Select Grade (20 seats each)
              </label>
              <select className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500">
                <option value="">-- Choose Grade --</option>
                 <option value="care">Child Care</option>
                <option value="nursery">Nursery</option>
                <option value="lkg">LKG</option>
                <option value="ukg">UKG</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full bg-orange-600 text-white py-2 rounded-lg hover:bg-orange-700 transition"
            >
              Submit Application
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

export default Contact;
