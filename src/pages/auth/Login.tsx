import React, { useState } from "react";
import {useNavigate} from "react-router-dom";

const Login = () => {
    const navigate=useNavigate();
    interface LoginDTO {
        email: string;
        password: string;
    }

    const [form, setForm] = useState<LoginDTO>({
        email: "",
        password: "",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log("Login Data", form);
    };

    return (
        <div className="min-h-screen flex bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 relative overflow-hidden">

            {/* 🔵 Decorative shapes */}
            <div className="absolute -top-32 -left-32 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 -right-32 w-[28rem] h-[28rem] bg-white/10 rounded-full blur-3xl"></div>

            {/* LEFT SECTION */}
            <div className="hidden lg:flex w-1/2 flex-col justify-center px-20 text-white relative z-10">
                <h2 className="text-5xl font-extrabold mb-6 leading-tight">
                    Learning <br /> Management System
                </h2>

                <p className="text-lg text-indigo-100 mb-10 max-w-md">
                    A smart platform to learn, practice, track progress,
                    and grow your skills consistently.
                </p>

                {/* Abstract student cards */}
                <div className="flex gap-6">
                    <div className="bg-white/15 backdrop-blur-lg rounded-xl p-6 w-40 shadow-lg">
                        <p className="text-3xl font-bold">📚</p>
                        <p className="mt-2 text-sm">Courses</p>
                    </div>

                    <div className="bg-white/15 backdrop-blur-lg rounded-xl p-6 w-40 shadow-lg">
                        <p className="text-3xl font-bold">🎓</p>
                        <p className="mt-2 text-sm">Students</p>
                    </div>

                    <div className="bg-white/15 backdrop-blur-lg rounded-xl p-6 w-40 shadow-lg">
                        <p className="text-3xl font-bold">📈</p>
                        <p className="mt-2 text-sm">Progress</p>
                    </div>
                </div>
            </div>

            {/* RIGHT SECTION */}
            <div className="w-full lg:w-1/2 flex items-center justify-center px-6 relative z-10">
                <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8">

                    <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
                        Welcome Back
                    </h1>
                    <p className="text-center text-gray-500 mb-8">
                        Login to your account
                    </p>

                    <form className="space-y-6" onSubmit={handleSubmit}>
                        {/* Email */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Email
                            </label>
                            <input
                                type="email"
                                name="email"
                                value={form.email}
                                onChange={handleChange}
                                placeholder="you@example.com"
                                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            />
                        </div>

                        {/* Password */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Password
                            </label>
                            <input
                                type="password"
                                name="password"
                                value={form.password}
                                onChange={handleChange}
                                placeholder="Enter your password"
                                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition shadow-md"
                        >
                            Login
                        </button>
                    </form>

                    <p className="text-center text-sm text-gray-500 mt-6">
                        Don’t have an account?{" "}
                        <span onClick={()=>navigate("/signup")} className="text-indigo-600 font-semibold cursor-pointer hover:underline">
                            Sign up
                        </span>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;
