export function Features() {
  return (
    <section id="features" className="max-w-6xl h-screen mx-auto flex justify-center ">
      <div className="container flex flex-col justify-center">
        <div className="text-center text-2xl  mb-5"><p>Features</p></div>
        <div className="sm:w-[50vw] mx-auto mb-8">
          <h2 className="sm:text-5xl text-3xl font-semibold text-center  text-gray-800">
            Powerful Tools for educational management
          </h2>
        </div>
    <div className="text-center sm:text-2xl mb-8 text-gray-800 font-light">
        <p>Comprehensive platform design to transform educational administration.</p>
    </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
            <h3 className="text-2xl font-semibold mb-4 text-gray-800">
              Centralized data management
            </h3>
            <p className="text-gray-600 text-lg">
             Single source of truth for all educational data, making it easy to access and manage.
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
            <h3 className="text-2xl font-semibold mb-4 text-gray-800">
              Attendance analytics
            </h3>
            <p className="text-gray-600 text-lg">
            Real-time insights into student attendance patterns to help improve engagement and retention.
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
            <h3 className="text-2xl font-semibold mb-4 text-gray-800">
             Student access portal
            </h3>
            <p className="text-gray-600 text-lg">
             Secure and user-friendly portal for students to access their academic information.
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
            <h3 className="text-2xl font-semibold mb-4 text-gray-800">
                Secure system
            </h3>
            <p className="text-gray-600 text-lg">
             Advanced security features to protect sensitive educational data from unauthorized access.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
