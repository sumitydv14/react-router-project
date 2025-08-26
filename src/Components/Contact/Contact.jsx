import Home from '../../assets/home.jpg';
const Contact = () => {
    return(
        <div className="flex flex-col md:flex-row items-center justify-center  p-6 bg-gray-100">
      {/* Left Side - Image */}
      <div className="md:w-1/2 w-full flex justify-center">
        <img 
          src={Home} 
          alt="Contact Us" 
          className="w-full max-w-md rounded-lg shadow-lg"
        />
      </div>
      
      {/* Right Side - Form */}
      <div className="md:w-1/2 w-full  p-8 rounded-lg  mt-6 md:mt-0">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Get in Touch</h2>
        <form className="space-y-4">
          <div>
            <label className="block text-gray-600 text-sm font-medium">Name</label>
            <input 
              type="text" 
              placeholder="Your Name" 
              className="w-full mt-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-700"
            />
          </div>
          <div>
            <label className="block text-gray-600 text-sm font-medium">Email</label>
            <input 
              type="email" 
              placeholder="Your Email" 
              className="w-full mt-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-700"
            />
          </div>
          <div>
            <label className="block text-gray-600 text-sm font-medium">Message</label>
            <textarea 
              placeholder="Your Message" 
              rows="4" 
              className="w-full mt-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-700"
            />
          </div>
          <button 
            type="submit" 
            className="w-full bg-amber-700 text-white font-semibold p-3 rounded-lg hover:bg-black transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
    )
}
export default Contact;