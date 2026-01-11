import React, { useState } from "react";
import {useNavigate} from "react-router-dom";

const Signup = () => {
    const navigate = useNavigate();
    interface SignupDTO {
        name: string;
        email: string;
        password: string;
        confirmPassword: string;
    }

    const [form, setForm] = useState<SignupDTO>({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log("Signup Data", form);
    };

    return (
        <div className="min-h-screen flex bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 relative overflow-hidden">

            {/* Decorative blobs */}
            <div className="absolute -top-32 -left-32 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 -right-32 w-[28rem] h-[28rem] bg-white/10 rounded-full blur-3xl"></div>

            {/* LEFT SECTION */}
            <div className="hidden lg:flex w-1/2 flex-col justify-center px-20 text-white relative z-10">
                <h2 className="text-5xl font-extrabold mb-6 leading-tight">
                    Join Our <br /> Learning Platform
                </h2>

                <p className="text-lg text-indigo-100 mb-10 max-w-md">
                    Create your account and start learning with structured courses,
                    progress tracking, and certifications.
                </p>

                <div className="grid grid-cols-2 gap-6 max-w-md">
                    <div className="bg-white/15 backdrop-blur-lg rounded-xl p-6 shadow-lg">
                        <p className="text-3xl">🧑‍🎓</p>
                        <p className="mt-2 text-sm">Students</p>
                    </div>

                    <div className="bg-white/15 backdrop-blur-lg rounded-xl p-6 shadow-lg">
                        <p className="text-3xl">📚</p>
                        <p className="mt-2 text-sm">Courses</p>
                    </div>

                    <div className="bg-white/15 backdrop-blur-lg rounded-xl p-6 shadow-lg">
                        <p className="text-3xl">🧠</p>
                        <p className="mt-2 text-sm">Skill Growth</p>
                    </div>

                    <div className="bg-white/15 backdrop-blur-lg rounded-xl p-6 shadow-lg">
                        <p className="text-3xl">📈</p>
                        <p className="mt-2 text-sm">Progress</p>
                    </div>
                </div>
            </div>

            {/* RIGHT SECTION */}
            <div className="w-full lg:w-1/2 flex items-center justify-center px-6 relative z-10">
                <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8">

                    <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
                        Create Account
                    </h1>
                    <p className="text-center text-gray-500 mb-8">
                        Sign up to get started
                    </p>

                    <form className="space-y-5" onSubmit={handleSubmit}>
                        {/* Name */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Full Name
                            </label>
                            <input
                                type="text"
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                placeholder="John Doe"
                                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            />
                        </div>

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
                                placeholder="Create a password"
                                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            />
                        </div>

                        {/* Confirm Password */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Confirm Password
                            </label>
                            <input
                                type="password"
                                name="confirmPassword"
                                value={form.confirmPassword}
                                onChange={handleChange}
                                placeholder="Re-enter password"
                                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition shadow-md"
                        >
                            Sign Up
                        </button>
                    </form>

                    <p className="text-center text-sm text-gray-500 mt-6">
                        Already have an account?{" "}
                        <span onClick={()=>navigate("/login")} className="text-indigo-600 font-semibold cursor-pointer hover:underline">
                            Login
                        </span>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Signup;
