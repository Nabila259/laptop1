 // src/app/page.tsx
export default function Home() {
  return (
    <main className="bg-gradient-to-b from-gray-50 to-white text-gray-800 relative overflow-hidden">
      {/* Floating Icons */}
      <div className="fixed top-1/3 left-4 animate-bounce z-50">
        <a href="#home" className="bg-blue-600 text-white p-3 rounded-full shadow-lg hover:opacity-80">🏠</a>
      </div>
      <div className="fixed top-1/2 right-4 animate-pulse z-50">
        <a href="#contact" className="bg-gray-700 text-white p-3 rounded-full shadow-lg hover:opacity-80">📞</a>
      </div>
      <div className="fixed bottom-1/3 right-4 animate-bounce z-50">
        <a href="#services" className="bg-blue-500 text-white p-3 rounded-full shadow-lg hover:opacity-80">💼</a>
      </div>

      {/* Hero Section */}
      <section
        id="home"
        className="h-screen flex flex-col items-center justify-center text-center px-6 bg-gradient-to-r from-blue-700 to-indigo-700 text-white"
      >
        <h1 className="text-5xl font-extrabold mb-4">Grow Your Business with Us 🚀</h1>
        <p className="text-lg max-w-2xl mb-6">
          We help you scale your business with modern strategies, creative design, and smart technology solutions.
        </p>
        <a
          href="#services"
          className="bg-white text-blue-700 px-6 py-3 rounded-full font-semibold shadow hover:bg-gray-200 transition"
        >
          Get Started
        </a>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Our Services</h2>
          <p className="text-gray-500 mb-12">Tailored solutions to boost your business growth.</p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-blue-50 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">📊 Business Consulting</h3>
              <p>Strategic advice to make your business successful.</p>
            </div>
            <div className="p-6 bg-gray-50 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">💻 Digital Marketing</h3>
              <p>SEO, social media, and online campaigns for growth.</p>
            </div>
            <div className="p-6 bg-blue-50 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">📈 Financial Planning</h3>
              <p>Smart financial strategies for long-term stability.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-gradient-to-r from-blue-100 to-indigo-100">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">About Us</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            We are a team of professionals dedicated to helping businesses succeed through modern solutions.
            With years of expertise, we aim to deliver excellence in every project.
          </p>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-10">What Our Clients Say</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-6 bg-blue-50 rounded-xl shadow">
              <p className="italic">"Their services transformed our business! Highly recommended."</p>
              <h4 className="mt-4 font-semibold">- Sarah Johnson</h4>
            </div>
            <div className="p-6 bg-gray-50 rounded-xl shadow">
              <p className="italic">"Professional, reliable, and results-driven. Great experience!"</p>
              <h4 className="mt-4 font-semibold">- Michael Lee</h4>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-blue-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Contact Us</h2>
          <p className="mb-8 text-gray-600">Ready to take your business to the next level? Let’s talk.</p>

          {/* Contact Info */}
          <div className="mb-10 space-y-2">
            <p className="text-lg">
              📧 Email:{" "}
              <a href="mailto:info@businesshub.com" className="text-blue-600">
                info@businesshub.com
              </a>
            </p>
            <p className="text-lg">
              📱 Phone:{" "}
              <a href="tel:+1234567890" className="text-blue-600">
                +1 234 567 890
              </a>
            </p>
          </div>

          {/* Contact Form */}
          <form className="grid gap-4 max-w-xl mx-auto">
            <input
              type="text"
              placeholder="Your Name"
              className="border border-gray-400 p-3 rounded-lg w-full"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="border border-gray-400 p-3 rounded-lg w-full"
            />
            <textarea
              placeholder="Your Message"
              rows={4}
              className="border border-gray-400 p-3 rounded-lg w-full"
            ></textarea>
            <button
              type="submit"
              className="bg-blue-600 text-white py-3 px-6 rounded-full hover:bg-blue-700 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-6 text-center space-y-2">
        <p>© {new Date().getFullYear()} Business Hub. All rights reserved.</p>
        <p>📧 info@businesshub.com | 📱 +1 234 567 890</p>
      </footer>
    </main>
  );
}
