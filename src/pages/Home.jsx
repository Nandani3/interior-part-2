import { useState } from "react";

export default function Home() {
  const [selected, setSelected] = useState(null);

  const categories = [
    {
      name: "Bedrooms",
      photos: [
        "/images/bd1.jpg",
        "/images/bd2.jpg",
        "/images/bd3.jpg",
        "/images/bd4.jpg",
        "/images/bd5.jpg",
      ],
    },
    {
      name: "Living Rooms",
      photos: [
        "/images/living1.jpg",
        "/images/living2.jpg",
        "/images/living3.jpg",
        "/images/living4.jpg",
        "/images/living5.jpg",
      ],
    },
    {
      name: "Kitchens",
      photos: [
        "/images/kitchen1.jpg",
        "/images/kitchen2.jpg",
        "/images/kitchen3.jpg",
        "/images/kitchen4.jpg",
        "/images/kitchen5.jpg",
      ],
    },
    {
      name: "Bathrooms",
      photos: [
        "/images/bath1.jpg",
        "/images/bath2.jpg",
        "/images/bath3.jpg",
        "/images/bath4.jpg",
        "/images/bath5.jpg",
      ],
    },
    {
      name: "Home Offices",
      photos: [
        "/images/office1.jpg",
        "/images/office2.jpg",
        "/images/office3.jpg",
        "/images/office4.jpg",
        "/images/office5.jpg",
      ],
    },
    {
      name: "Dining Rooms",
      photos: [
        "/images/dining1.jpg",
        "/images/dining2.jpg",
        "/images/dining3.jpg",
        "/images/dining4.jpg",
        "/images/dining5.jpg",
      ],
    },
  ];
  function RoomCategories() {
    return (
      <section className="py-20 px-6 bg-gray-100">
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {categories.map((category, index) => (
            <div
              key={index}
              className="relative rounded-2xl overflow-hidden shadow-lg"
            >
              {/* Show first photo in the array */}
              <img
                src={category.photos[0]}
                alt={category.name}
                className="w-full h-64 object-cover"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-50"></div>
              {/* Text overlay */}
              <h2 className="absolute bottom-4 left-4 text-white text-2xl font-bold drop-shadow-lg">
                {category.name}
              </h2>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section
        id="hero"
        className="relative flex flex-col items-center justify-center min-h-screen bg-cover bg-center text-center px-6"
        style={{ backgroundImage: "url('/images/photo1.avif')" }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 max-w-3xl">
          <h1 className="text-6xl font-extrabold text-white mb-4">
            Welcome to Interior Insight
          </h1>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto">
            Design and visualize your dream interiors with the power of AI.
            Upload a photo of your room and let our system redesign it with
            modern, classic, or custom styles
          </p>
          <div className="mt-8 flex space-x-4 justify-center">
            <button className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700">
              Get Started
            </button>
            <button className="px-6 py-3 bg-gray-200 text-gray-800 rounded-lg shadow hover:bg-gray-300">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section
        id="features"
        className="min-h-screen  white flex flex-col items-center justify-center px-6 py-20"
      >
        <h2 className="text-4xl font-bold mb-10 text-black">Our Features</h2>
        <div className="grid md:grid-cols-3 gap-10 max-w-6xl">
          {/* Feature 1 */}
          <div
            className="relative bg-slate-400 rounded-2xl shadow hover:shadow-2xl transition transform hover:-translate-y-2 overflow-hidden h-96"
            style={{
              backgroundImage: "url('/images/ai.jpg')",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            {/* Overlay */}
            <div className="absolute inset-0 bg-black bg-opacity-40"></div>

            {/* Content */}
            <div className="relative z-10 p-8 h-full flex flex-col justify-center items-start text-white">
              <h3 className="text-2xl font-bold mb-3">AI-Powered Designs</h3>
              <p className="text-gray-100">
                Instantly transform your room into multiple interior styles with
                just one upload. Save time and explore endless creative
                possibilities.
              </p>
            </div>
          </div>

          {/* Feature 2 */}
          <div
            className="relative rounded-2xl shadow hover:shadow-2xl transition transform hover:-translate-y-2 overflow-hidden h-96"
            style={{
              backgroundImage: "url('/images/ai2.jpg')",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div className="absolute inset-0 bg-black bg-opacity-40"></div>
            <div className="relative z-10 p-8 h-full flex flex-col justify-center items-start text-white">
              <h3 className="text-2xl font-bold mb-3">Smart Customization</h3>
              <p className="text-gray-100">
                Adjust furniture, wall colors, lighting, and layout to perfectly
                match your style. Your dream design — your way.
              </p>
            </div>
          </div>

          {/* Feature 3 */}
          <div
            className="relative rounded-2xl shadow hover:shadow-2xl transition transform hover:-translate-y-2 overflow-hidden h-96"
            style={{
              backgroundImage: "url('/images/ai4.jpg')",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div className="absolute inset-0 bg-black bg-opacity-40"></div>
            <div className="relative z-10 p-8 h-full flex flex-col justify-center items-start text-white">
              <h3 className="text-2xl font-bold mb-3">Save & Share</h3>
              <p className="text-gray-100">
                Save your favorite designs in one place, download high-quality
                renders, and share them with family, clients, or on social
                media.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* About Section (Gallery) */}
      <section
        id="About"
        className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-6 py-20"
      >
        <h2 className="text-4xl font-bold mb-6 text-gray-800">About Us</h2>
        <p className="max-w-3xl text-lg text-gray-700 leading-relaxed text-center mb-12">
          Interior Insight is a next-gen platform that helps you visualize and
          plan your dream interiors. Whether you’re a homeowner, architect, or
          designer, our AI-powered tool makes the design process simple, fast,
          and inspiring.
        </p>

        {/* Categories */}
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl w-full mb-12">
          {categories.map((cat, idx) => (
            <div
              key={idx}
              className="relative cursor-pointer rounded-2xl overflow-hidden shadow-lg group"
              onClick={() => setSelected(selected === idx ? null : idx)}
            >
              {/* Background Image (first photo of each category) */}
              <img
                src={cat.photos[0]}
                alt={cat.name}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
              />

              {/* Dark overlay to make text readable */}
              <div className="absolute inset-0 bg-black/30"></div>

              {/* Text on top of photo */}
              <div className="absolute bottom-4 left-0 w-full text-center text-white">
                <h3 className="text-lg font-bold">{cat.name}</h3>
                {/* <p className="text-sm">
                  Click to view {cat.photos.length} designs
                </p> */}
              </div>
            </div>
          ))}
        </div>

        {/* Selected Photos */}
        {selected !== null && (
          <div className="max-w-6xl mx-auto grid md:grid-cols-5 gap-4">
            {categories[selected].photos.map((photo, idx) => (
              <img
                key={idx}
                src={photo}
                alt={`${categories[selected].name} ${idx + 1}`}
                className="w-full h-40 object-cover rounded-xl shadow-md"
              />
            ))}
          </div>
        )}
      </section>

      {/* Contact Section */}
      <section
        id="Contact"
        className="min-h-screen bg-blue-600 flex flex-col items-center justify-center px-6 py-20 text-white"
      >
        <h2 className="text-4xl font-bold mb-6">Get in Touch</h2>
        <p className="max-w-2xl mb-6 text-lg text-center">
          Have questions or ideas? Reach out to us and let’s design something
          amazing together.
        </p>
        <form className="bg-white text-gray-800 p-6 rounded-lg shadow-md w-full max-w-lg">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 mb-4 border rounded"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 mb-4 border rounded"
          />
          <textarea
            placeholder="Your Message"
            className="w-full p-3 mb-4 border rounded h-32"
          ></textarea>
          <button className="w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700">
            Send Message
          </button>
        </form>
      </section>
    </div>
  );
}
