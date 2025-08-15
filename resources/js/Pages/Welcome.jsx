import { Head, Link } from "@inertiajs/react";

export default function Welcome({ auth }) {
  return (
    <>
      <Head title="Welcome" />

      {/* Navbar */}
      <header className="fixed top-0 left-0 w-full z-50 bg-white backdrop-blur border-b border-gray-200">
        <nav className="max-w-7xl mx-auto flex justify-between items-center py-4 px-6">
          {/* Logo */}
          <div className="text-xl font-bold text-gray-900 tracking-tight">
            My<span className="text-blue-600">Notes</span>
          </div>

          {/* Nav Links */}
          <div className="flex items-center gap-6 text-sm font-medium text-gray-600">
            <a href="#features" className="hover:text-blue-600 transition">
              Features
            </a>
            <a href="#solutions" className="hover:text-blue-600 transition">
              Solutions
            </a>
            <a href="#pricing" className="hover:text-blue-600 transition">
              Pricing
            </a>
          </div>

          {/* Auth Buttons */}
          <div className="flex items-center gap-4">
            {auth.user ? (
              <Link
                href={route("dashboard")}
                className="rounded-lg px-4 py-2 bg-blue-600 text-white hover:bg-blue-700 transition">
                Dashboard
              </Link>
            ) : (
              <>
                <a
              href={route("google.auth")}
              data-inertia="false"
              className="inline-flex items-center justify-center w-full px-5 py-3 bg-white border border-gray-200 rounded-full font-medium text-gray-700 shadow-sm hover:bg-gray-50 hover:scale-105 transition duration-150">
              <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="none">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
              Signin with Google
            </a>
              </>
            )}
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="mt-24 bg-gray-50 relative overflow-hidden">
        <section className="max-w-7xl mx-auto px-6 py-20 text-center relative">
          {/* Floating Elements */}
          <div className="absolute top-10 left-10 w-32 bg-white shadow-md rounded-xl p-4 rotate-[-6deg]">
            <p className="text-sm font-medium">Quick Notes</p>
          </div>
          <div className="absolute bottom-16 right-10 w-40 bg-white shadow-md rounded-xl p-4 rotate-[5deg]">
            <p className="text-sm font-medium">Search 🔍</p>
          </div>

          {/* Main Hero Content */}
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
            Organize, Search, and Save  
            <span className="block text-gray-500 font-light">
              all your notes in one place
            </span>
          </h1>
          <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
            MyNotes is your personal cloud-based notebook. Write, store, and find your notes effortlessly — anywhere, anytime.
          </p>

          {/* CTAs */}
            <div className="mt-8 flex justify-center gap-4">
            <div className="">
               <a
              href={route("google.auth")}
              data-inertia="false"
              className="inline-flex items-center justify-center w-full px-5 py-3 bg-white border border-gray-200 rounded-full font-medium text-gray-700 shadow-sm hover:bg-gray-50 hover:scale-105 transition duration-150">
              <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="none">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
              Signin with Google
            </a>
            </div>
            
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="bg-white py-20">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-3xl font-bold text-center text-gray-900">
              Why Choose MyNotes?
            </h2>
            <p className="mt-3 text-gray-600 text-center max-w-2xl mx-auto">
              Streamlined note-taking designed for developers, students, and creators.
            </p>

            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {[
                {
                  title: "Organize Effortlessly",
                  desc: "Categorize and tag your notes for quick access.",
                  icon: "🗂️",
                },
                {
                  title: "Search Instantly",
                  desc: "Find exactly what you need with advanced filters.",
                  icon: "🔍",
                },
                {
                  title: "Access Anywhere",
                  desc: "Your notes are synced across all your devices.",
                  icon: "📱",
                },
              ].map((feature, idx) => (
                <div
                  key={idx}
                  className="bg-gray-50 p-6 rounded-xl shadow hover:shadow-lg transition">
                  <div className="text-4xl">{feature.icon}</div>
                  <h3 className="mt-4 text-xl font-semibold text-gray-800">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-gray-600">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
