"use client"; // optional if you plan to add interactive components

import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gray-50 flex flex-col">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-32 bg-blue-600 text-white">
        <h1 className="text-5xl font-bold mb-4">Welcome to E-Learn</h1>
        <p className="text-xl mb-8 max-w-xl">
          Learn anything, anytime. Explore courses, track progress, and become a pro in your field.
        </p>
        <div className="flex gap-4">
          <Link
            href="/auth/register"
            className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded font-medium transition"
          >
            Get Started
          </Link>
          <Link
            href="/auth/login"
            className="bg-white text-blue-600 hover:bg-gray-100 px-6 py-3 rounded font-medium transition"
          >
            Login
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white p-6 rounded shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold mb-2">Wide Range of Courses</h2>
          <p>Explore hundreds of courses in technology, science, and arts to upskill yourself.</p>
        </div>
        <div className="bg-white p-6 rounded shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold mb-2">Track Your Progress</h2>
          <p>Keep track of your learning journey with dashboards and milestones.</p>
        </div>
        <div className="bg-white p-6 rounded shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold mb-2">Expert Instructors</h2>
          <p>Learn from industry professionals who share real-world knowledge and tips.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-6 text-center">
        &copy; {new Date().getFullYear()} E-Learn. All rights reserved.
      </footer>
    </main>
  );
}
