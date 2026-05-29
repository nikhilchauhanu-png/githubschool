export default function SchoolWebsite() {
  return (
    <div className="min-h-screen bg-white text-gray-800">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-5 shadow-md sticky top-0 bg-white z-50">
        <div className="flex items-center gap-3">
          <img
            src="/logo.png"
            alt="St. Ann's Convent School Logo"
            className="w-14 h-14 rounded-full object-cover bg-white shadow-md"
          />
          <h1 className="text-2xl font-bold text-red-500">
            St. Ann's Convent School
          </h1>
        </div>

        <div className="flex gap-6 text-sm md:text-base">
          <a href="#home" className="hover:text-red-500">Home</a>
          <a href="#about" className="hover:text-red-500">About</a>
          <a href="#admissions" className="hover:text-red-500">Admissions</a>
          <a href="#gallery" className="hover:text-red-500">Gallery</a>
          <a href="#contact" className="hover:text-red-500">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="h-[90vh] flex flex-col justify-center items-center text-center px-6 bg-gradient-to-r from-yellow-400 via-white to-red-400"
      >
        <img
          src="/logo.png"
          alt="School Logo"
          className="w-40 h-40 rounded-full shadow-2xl mb-8 object-cover bg-white p-2"
        />

        <h2 className="text-5xl md:text-6xl font-bold mb-6 text-red-700">
          Welcome to St. Ann's Convent School, Agra
        </h2>

        <p className="max-w-2xl text-lg md:text-xl mb-8 text-gray-700">
          Providing quality convent education with values, discipline,
          creativity, and modern learning for a brighter future in Agra.
        </p>

        <div className="flex gap-4">
          <button className="bg-red-500 text-white px-6 py-3 rounded-2xl font-semibold shadow-lg hover:scale-105 transition">
            Admissions Open
          </button>

          <button className="border border-red-500 text-red-500 px-6 py-3 rounded-2xl hover:bg-red-500 hover:text-white transition">
            Learn More
          </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-8 md:px-20 bg-gray-50">
        <div className="grid md:grid-cols-2 gap-10 items-center">

          <img
            src="https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1200&auto=format&fit=crop"
            alt="School"
            className="rounded-3xl shadow-xl"
          />

          <div>
            <h3 className="text-4xl font-bold mb-6 text-red-500">
              About Our School
            </h3>

            <p className="text-lg leading-8 text-gray-700">
              St. Ann's Convent School, Agra is committed to academic
              excellence, discipline, moral values, and holistic student
              development. Our modern teaching methods, caring environment,
              and focus on extracurricular growth help students succeed
              confidently in every field.
            </p>

            <div className="grid grid-cols-2 gap-6 mt-10">
              <div className="bg-white p-6 rounded-2xl shadow-md">
                <h4 className="text-3xl font-bold text-red-500">15+</h4>
                <p>Years of Excellence</p>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-md">
                <h4 className="text-3xl font-bold text-red-500">2000+</h4>
                <p>Students</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="py-20 px-8 md:px-20">
        <div className="text-center mb-14">
          <h3 className="text-4xl font-bold text-red-500">
            Facilities
          </h3>

          <p className="mt-4 text-gray-600">
            Providing world-class infrastructure for learning.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition">
            <h4 className="text-2xl font-semibold mb-4 text-red-500">
              Smart Classrooms
            </h4>

            <p className="text-gray-600">
              Modern digital classrooms for interactive learning.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition">
            <h4 className="text-2xl font-semibold mb-4 text-red-500">
              Sports Complex
            </h4>

            <p className="text-gray-600">
              Indoor and outdoor sports facilities for students.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition">
            <h4 className="text-2xl font-semibold mb-4 text-red-500">
              Science Labs
            </h4>

            <p className="text-gray-600">
              Advanced labs for practical learning and experiments.
            </p>
          </div>
        </div>
      </section>

      {/* Admissions */}
      <section
        id="admissions"
        className="py-20 px-8 md:px-20 bg-red-500 text-white"
      >
        <div className="max-w-4xl mx-auto text-center">

          <h3 className="text-4xl font-bold mb-6">
            Admissions Open 2026
          </h3>

          <p className="text-lg leading-8 mb-10">
            Join our school and provide your child with the best educational
            environment to grow academically and personally.
          </p>

          <form className="grid md:grid-cols-2 gap-6 bg-white p-8 rounded-3xl text-gray-800 shadow-2xl">

            <input
              type="text"
              placeholder="Student Name"
              className="p-4 rounded-xl border"
            />

            <input
              type="text"
              placeholder="Parent Name"
              className="p-4 rounded-xl border"
            />

            <input
              type="email"
              placeholder="Email"
              className="p-4 rounded-xl border"
            />

            <input
              type="tel"
              placeholder="Phone Number"
              className="p-4 rounded-xl border"
            />

            <textarea
              placeholder="Message"
              className="p-4 rounded-xl border md:col-span-2 h-32"
            />

            <button className="bg-red-500 text-white py-4 rounded-xl font-semibold md:col-span-2 hover:bg-red-600 transition">
              Submit Inquiry
            </button>

          </form>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="py-20 px-8 md:px-20 bg-gray-50">

        <div className="text-center mb-14">
          <h3 className="text-4xl font-bold text-red-500">
            School Gallery
          </h3>

          <p className="mt-4 text-gray-600">
            Moments from our campus life.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">

          <img
            src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1200&auto=format&fit=crop"
            alt="Gallery"
            className="rounded-3xl shadow-lg hover:scale-105 transition duration-300"
          />

          <img
            src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1200&auto=format&fit=crop"
            alt="Gallery"
            className="rounded-3xl shadow-lg hover:scale-105 transition duration-300"
          />

          <img
            src="https://images.unsplash.com/photo-1513258496099-48168024aec0?q=80&w=1200&auto=format&fit=crop"
            alt="Gallery"
            className="rounded-3xl shadow-lg hover:scale-105 transition duration-300"
          />

        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 px-8 md:px-20">

        <div className="grid md:grid-cols-2 gap-10 items-center">

          <div>
            <h3 className="text-4xl font-bold text-red-500 mb-6">
              Contact Us
            </h3>

            <p className="text-lg text-gray-700 mb-4">
              Address: Agra, Uttar Pradesh
            </p>

            <p className="text-lg text-gray-700 mb-4">
              Phone: +91 XXXXXXXXXX
            </p>

            <p className="text-lg text-gray-700 mb-4">
              Email: contact@stannsconventschool.com
            </p>
          </div>

          <div className="bg-red-500 text-white p-10 rounded-3xl shadow-xl">
            <h4 className="text-2xl font-semibold mb-4">
              Why Choose Us?
            </h4>

            <ul className="space-y-4 text-lg">
              <li>✔ Experienced Faculty</li>
              <li>✔ Smart Learning Environment</li>
              <li>✔ Sports & Extracurricular Activities</li>
              <li>✔ Safe & Secure Campus</li>
            </ul>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white text-center py-8">
        <p>
          © 2026 St. Ann's Convent School, Agra. All Rights Reserved.
        </p>
      </footer>
    </div>
  );
}
