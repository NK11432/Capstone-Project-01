"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) {
      router.push("/dashboard");
    }
  }, [router]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Bridging the Digital Divide Securely
          </h1>
          <p className="text-xl text-gray-700 mb-4">
            Lightweight Defenses for Fair and Safe Satellite Internet
          </p>
          <p className="text-lg text-gray-600 mb-12">
            Empowering underserved students in rural communities with secure, reliable internet access
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="text-4xl mb-4">🛡️</div>
              <h3 className="text-xl font-semibold mb-2">Secure Access</h3>
              <p className="text-gray-600">
                Advanced security protocols to protect student data and privacy
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="text-4xl mb-4">📡</div>
              <h3 className="text-xl font-semibold mb-2">Real-Time Monitoring</h3>
              <p className="text-gray-600">
                Track connectivity and network performance in real-time
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="text-4xl mb-4">🌍</div>
              <h3 className="text-xl font-semibold mb-2">Social Impact</h3>
              <p className="text-gray-600">
                Measure and report on community reach and student success
              </p>
            </div>
          </div>

          <div className="flex gap-4 justify-center">
            <Link
              href="/login"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold border-2 border-blue-600 hover:bg-blue-50 transition-colors"
            >
              Register
            </Link>
          </div>

          <div className="mt-16 bg-white rounded-lg shadow-md p-8 text-left">
            <h2 className="text-2xl font-bold mb-4">Project Overview</h2>
            <p className="text-gray-700 mb-4">
              This capstone project addresses the critical need for secure, accessible internet
              connectivity in underserved rural communities. By implementing lightweight security
              defenses specifically designed for satellite internet infrastructure, we ensure that
              students can safely access educational resources without compromising their privacy
              or security.
            </p>
            <h3 className="text-xl font-semibold mb-3">Key Features:</h3>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>User registration and authentication</li>
              <li>Dashboard with real-time connectivity monitoring</li>
              <li>Security settings and network management</li>
              <li>Social impact tracking and reporting</li>
              <li>Contact and feedback systems</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
