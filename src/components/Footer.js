import React from "react";

function Footer() {
  return (
    <footer className="bg-white text-gray-800 shadow-inner">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="col-span-1 lg:col-span-2">
            <div className="flex items-center mb-4">
              <a
                href="https://gdscnits.in"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="./images/logo.png"
                  alt="GDGC Store Logo"
                  className="w-10 h-10 object-contain rounded-md mr-3"
                />
              </a>
              <h3 className="text-xl font-bold text-gray-900">GDGC Store</h3>
            </div>

            <p className="text-gray-600 mb-4 max-w-md">
              Your premier destination for Google Developer Group merchandise
              and tech swag. Connect, learn, and represent your developer
              community.
            </p>
            <div className="flex space-x-4">
              {/* Instagram */}
              <a
                href="https://www.instagram.com/gdgc_nits/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-pink-500 hover:text-gray-900 transition-colors"
              >
                <span className="sr-only">Instagram</span>
                <svg
                  className="h-6 w-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.17.055 1.97.24 2.426.403a4.92 4.92 0 011.675 1.093 4.92 4.92 0 011.093 1.675c.163.456.348 1.256.403 2.426.058 1.266.07 1.645.07 4.85s-.012 3.584-.07 4.85c-.055 1.17-.24 1.97-.403 2.426a4.92 4.92 0 01-1.093 1.675 4.92 4.92 0 01-1.675 1.093c-.456.163-1.256.348-2.426.403-1.266.058-1.645.07-4.85.07s-3.584-.012-4.85-.07c-1.17-.055-1.97-.24-2.426-.403a4.92 4.92 0 01-1.675-1.093 4.92 4.92 0 01-1.093-1.675c-.163-.456-.348-1.256-.403-2.426C2.175 15.747 2.163 15.368 2.163 12s.012-3.584.07-4.85c.055-1.17.24-1.97.403-2.426a4.92 4.92 0 011.093-1.675 4.92 4.92 0 011.675-1.093c.456-.163 1.256-.348 2.426-.403C8.416 2.175 8.796 2.163 12 2.163zm0 1.802c-3.17 0-3.544.012-4.796.069-1.016.045-1.566.197-1.93.33a3.117 3.117 0 00-1.13.736 3.117 3.117 0 00-.736 1.13c-.133.364-.285.914-.33 1.93-.057 1.252-.069 1.626-.069 4.796s.012 3.544.069 4.796c.045 1.016.197 1.566.33 1.93.182.466.428.875.736 1.13.255.255.664.554 1.13.736.364.133.914.285 1.93.33 1.252.057 1.626.069 4.796.069s3.544-.012 4.796-.069c1.016-.045 1.566-.197 1.93-.33a3.117 3.117 0 001.13-.736 3.117 3.117 0 00.736-1.13c.133-.364.285-.914.33-1.93.057-1.252.069-1.626.069-4.796s-.012-3.544-.069-4.796c-.045-1.016-.197-1.566-.33-1.93a3.117 3.117 0 00-.736-1.13 3.117 3.117 0 00-1.13-.736c-.364-.133-.914-.285-1.93-.33-1.252-.057-1.626-.069-4.796-.069zm0 4.838a5 5 0 110 10 5 5 0 010-10zm0 1.802a3.198 3.198 0 100 6.396 3.198 3.198 0 000-6.396zm5.406-2.906a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" />
                </svg>
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/company/gdgcnits/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 hover:text-gray-900 transition-colors"
              >
                <span className="sr-only">LinkedIn</span>
                <svg
                  className="h-6 w-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>

              {/* Facebook */}
              <a
                href="https://www.facebook.com/gdgnits"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 hover:text-gray-900 transition-colors"
              >
                <span className="sr-only">Facebook</span>
                <svg
                  className="h-6 w-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M22.675 0h-21.35C.597 0 0 .597 0 1.326v21.348C0 23.403.597 24 1.326 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.464.099 2.797.143v3.24h-1.919c-1.505 0-1.796.716-1.796 1.765v2.315h3.59l-.467 3.622h-3.123V24h6.116C23.403 24 24 23.403 24 22.674V1.326C24 .597 23.403 0 22.675 0z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-gray-900">
              Contact Us
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <svg
                  className="h-5 w-5 text-red-400 mt-0.5 mr-2"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M1.5 8.67v8.58a3 3 0 003 3h15a3 3 0 003-3V8.67l-8.928 5.493a3 3 0 01-3.144 0L1.5 8.67z" />
                  <path d="M22.5 6.908V6.75a3 3 0 00-3-3h-15a3 3 0 00-3 3v.158l9.714 5.978a1.5 1.5 0 001.572 0L22.5 6.908z" />
                </svg>
                <span>contact@gdgcstore.com</span>
              </li>
              <li className="flex items-start">
                <svg
                  className="h-5 w-5 text-yellow-400 mt-0.5 mr-2"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    fillRule="evenodd"
                    d="M1.5 4.5a3 3 0 013-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 01-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 006.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 011.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 01-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>8011885784</span>
              </li>
              <li className="flex items-start">
                <svg
                  className="h-5 w-5 text-blue-400 mt-0.5 mr-2"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    fillRule="evenodd"
                    d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a16.975 16.975 0 001.144-.742 19.58 19.58 0 002.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 00-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 002.682 2.282 16.975 16.975 0 001.145.742zM12 13.5a3 3 0 100-6 3 3 0 000 6z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>Google Developer On Campus, NIT Silchar</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright Section */}
      <div className="bg-gray-100 py-4">
        <div className="max-w-7xl mx-auto px-6 text-center text-gray-500">
          <p>&copy; 2025 GDGC Store. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
