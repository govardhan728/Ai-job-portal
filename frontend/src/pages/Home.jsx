import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-blue-700 via-indigo-700 to-slate-900 py-20 text-white">
        <div className="mx-auto max-w-6xl px-6 text-center animate-fade-in-up">
          <span className="inline-block rounded-full bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-blue-200 backdrop-blur-md animate-float-slow">
            ✨ Next-Gen AI Powered Career Platform
          </span>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Smart AI Job Portal & Career Assistant
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base text-blue-100 sm:text-lg">
            Land your dream job with AI-powered resume analysis, intelligent job recommendations, automated skill gap insights, and 24/7 AI career guidance.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/jobs"
              className="rounded-xl bg-white px-6 py-3 text-sm font-bold text-blue-700 shadow-lg hover:bg-slate-100 transition transform hover:-translate-y-0.5"
            >
              🔍 Browse All Jobs
            </Link>
            <Link
              to="/student-dashboard"
              className="rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 px-6 py-3 text-sm font-bold text-white shadow-lg hover:from-emerald-600 hover:to-teal-600 transition transform hover:-translate-y-0.5"
            >
              🤖 Try AI Assistant Features
            </Link>
          </div>
        </div>
      </section>

      {/* AI Features Grid */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-slate-900">Core AI Features</h2>
          <p className="mt-2 text-sm text-slate-600">Empowering job seekers and recruiters with artificial intelligence</p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-lg hover:-translate-y-1.5 transition-all duration-300 animate-fade-in-up">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-2xl text-blue-700">
              📄
            </div>
            <h3 className="mt-4 text-lg font-bold text-slate-900">AI Resume Analyzer</h3>
            <p className="mt-2 text-xs text-slate-600 leading-relaxed">
              Upload your resume for instant ATS formatting checks, keyword matching, and targeted improvements.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-lg hover:-translate-y-1.5 transition-all duration-300 animate-fade-in-up" style={{ animationDelay: "80ms" }}>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-2xl text-indigo-700">
              🎯
            </div>
            <h3 className="mt-4 text-lg font-bold text-slate-900">AI Job Matcher</h3>
            <p className="mt-2 text-xs text-slate-600 leading-relaxed">
              Get intelligent job recommendations scored specifically against your technical skills and profile.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-lg hover:-translate-y-1.5 transition-all duration-300 animate-fade-in-up" style={{ animationDelay: "160ms" }}>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-2xl text-emerald-700">
              📊
            </div>
            <h3 className="mt-4 text-lg font-bold text-slate-900">Skill Gap Analysis</h3>
            <p className="mt-2 text-xs text-slate-600 leading-relaxed">
              Identify missing skills required for your target job and follow personalized learning roadmaps.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-lg hover:-translate-y-1.5 transition-all duration-300 animate-fade-in-up" style={{ animationDelay: "240ms" }}>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-2xl text-purple-700">
              🤖
            </div>
            <h3 className="mt-4 text-lg font-bold text-slate-900">AI Career Assistant</h3>
            <p className="mt-2 text-xs text-slate-600 leading-relaxed">
              Chat with your 24/7 AI Career Assistant for interview prep tips, role advice, and resume optimization.
            </p>
          </div>

        </div>
      </section>

    </div>
  );
}
