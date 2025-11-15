import React from 'react'

const ContactUs = () => {
  return (
    <div className="w-full min-h-screen flex flex-col justify-between bg-gray-50 p-6 md:p-12">
        {/* Main Contact Section */}
        <main className="flex flex-col items-center text-center gap-6 mt-10">
        <h1 className="text-3xl font-bold">Contact Us</h1>
        <p className="text-lg text-gray-600 max-w-xl">
        We are always here to help you. For any queries related to car parts,
        orders, or support, feel free to contact us anytime.
        </p>


        <div className="bg-white shadow-lg rounded-2xl p-6 md:p-10 flex flex-col gap-4 w-full max-w-md">
        <div>
        <h3 className="text-xl font-semibold">📧 Email</h3>
        <p className="text-gray-700 text-lg">support@hamidmotors.com</p>
        </div>


        <div>
        <h3 className="text-xl font-semibold">📞 Contact Number</h3>
        <p className="text-gray-700 text-lg">+91 98765 43210</p>
        </div>
        </div>
        </main>


        {/* Footer */}
        <footer className="w-full bg-black text-white text-center py-6 mt-16 rounded-xl">
        <p className="text-lg">Hamid Motors © {new Date().getFullYear()} | All Rights Reserved</p>
        </footer>
    </div>
    )
}

export default ContactUs