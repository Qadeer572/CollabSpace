export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col md:flex-row relative overflow-hidden">
      {/* Left Side Content */}
      <div className="w-full md:w-1/2 flex flex-col items-center justify-center text-center p-10 bg-gradient-to-br from-white to-blue-50 dark:from-gray-900 dark:to-gray-800 relative z-10">
        <h1 className="text-5xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent mb-6">
          Welcome to Our Platform
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 max-w-md mb-8">
          Explore modern solutions, learn interactively, and start your journey 
          into cutting-edge technology with us.
        </p>
        <button className="px-8 py-3 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold shadow-lg hover:scale-105 transform transition duration-300">
          Get Started
        </button>
      </div>

      {/* Invisible Tilted Divider */}
      <div className="absolute inset-y-0 left-1/2 w-0 transform -skew-x-12 z-10"></div>

      {/* Right Side Image */}
      <div className="w-full md:w-1/2 flex items-center justify-start bg-gradient-to-br from-blue-500 to-purple-600 relative z-10 overflow-hidden">
        <img
          src="/collab.jpeg"
          alt="Tech Illustration"
          className="max-h-[80%] rounded-2xl shadow-2xl object-cover w-full md:w-[calc(100%-2rem)] transform translate-x-4"
        />
      </div>
    </div>
  );
}