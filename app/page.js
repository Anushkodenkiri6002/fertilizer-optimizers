import Link from "next/link";

export default function Home() {
return (
  <div className="min-h-screen flex flex-col bg-gradient-to-br from-[#e6f4ea] via-[#d1fae5] to-[#bbf7d0]">

    {/* Header */}
    <header className="w-full flex items-center justify-between px-8 py-5 backdrop-blur bg-white/70 shadow-sm">
      <h1 className="text-2xl font-extrabold bg-gradient-to-r from-green-700 to-emerald-500 bg-clip-text text-transparent">
        🌱 Fertilizer Optimizer
      </h1>

      <nav className="hidden md:flex gap-8 text-gray-700 font-medium">
        <a href="#" className="hover:text-green-700 transition">Home</a>
        <a href="#" className="hover:text-green-700 transition">Features</a>
        <a href="#" className="hover:text-green-700 transition">About</a>
      </nav>

      <Link href="/login">
        <button className="bg-gradient-to-r from-green-600 to-emerald-500 text-white px-6 py-2 rounded-xl shadow-lg hover:scale-105 transition">
          Login
        </button>
      </Link>
    </header>

    {/* Hero Section */}
    <main className="flex-1 flex flex-col md:flex-row items-center justify-between px-8 md:px-20 py-20 gap-12 relative overflow-hidden">

      {/* Decorative Glow */}
      <div className="absolute w-96 h-96 bg-green-300 rounded-full blur-[120px] opacity-40 top-10 left-10"></div>
      <div className="absolute w-96 h-96 bg-emerald-400 rounded-full blur-[120px] opacity-40 bottom-10 right-10"></div>

      {/* Left Content */}
      <div className="max-w-xl text-center md:text-left relative z-10">
        <h2 className="text-5xl font-extrabold leading-tight mb-6 bg-gradient-to-r from-green-800 to-emerald-600 bg-clip-text text-transparent">
          Sustainable Fertilizer Optimization Using AI
        </h2>

        <p className="text-gray-700 text-lg mb-8">
          Smart eco-friendly fertilizer recommendations that boost crop yield,
          improve soil fertility, and protect the environment — powered by AI.
        </p>

        <Link href="/login">
          <button className="bg-gradient-to-r from-green-600 to-emerald-500 text-white px-8 py-4 rounded-2xl text-lg shadow-xl hover:scale-105 transition">
            Get Started
          </button>
        </Link>
      </div>

      <div className="flex-1 flex justify-center relative z-10">
        <div className="w-full max-w-md h-80  bg-white/60 backdrop-blur-lg border border-white/40 rounded-3xl shadow-2xl flex items-center justify-center text-green-700 text-center p-6">
          🌾 Your Farming / AI Illustration Here
        </div>
      </div>
    </main>

    {/* Features Section */}
    <section className="py-20 px-8 md:px-20 bg-white/60 backdrop-blur-lg">
      <h3 className="text-3xl font-bold text-center text-green-800 mb-14">
        Why Farmers Love Our AI
      </h3>

      <div className="grid md:grid-cols-3 gap-10">
        <div className="p-8 rounded-2xl bg-gradient-to-br from-green-100 to-green-50 shadow-lg hover:shadow-xl transition">
          <h4 className="text-xl font-semibold mb-3">🌱 Eco-Friendly</h4>
          <p className="text-gray-600">Reduce chemical dependency and maintain soil health naturally.</p>
        </div>

        <div className="p-8 rounded-2xl bg-gradient-to-br from-emerald-100 to-emerald-50 shadow-lg hover:shadow-xl transition">
          <h4 className="text-xl font-semibold mb-3">📈 Higher Yield</h4>
          <p className="text-gray-600">Optimized nutrient plans tailored for your crop type.</p>
        </div>

        <div className="p-8 rounded-2xl bg-gradient-to-br from-lime-100 to-lime-50 shadow-lg hover:shadow-xl transition">
          <h4 className="text-xl font-semibold mb-3">🤖 AI Powered</h4>
          <p className="text-gray-600">Advanced AI models analyze farming needs instantly.</p>
        </div>
      </div>
    </section>

    {/* Footer */}
    <footer className="bg-gradient-to-r from-green-700 to-emerald-600 text-white text-center py-8 mt-10">
      <p className="font-medium">© {new Date().getFullYear()} Sustainable Fertilizer Optimizer</p>
      <p className="text-sm opacity-90">Empowering smart and sustainable agriculture 🌾</p>
    </footer>

  </div>
);


}
