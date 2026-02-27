import { useState } from "react";
import axios from 'axios';
import { toast } from 'react-toastify'
import Cookies from 'js-cookie'
import {type  NavigateFunction } from "react-router-dom";
import { useNavigate } from "react-router-dom";

export default function Login() {
    const [email, setemail] = useState<string | null>(null);
    const [password, setpassword] = useState<string | null>(null);
    const [loading, setloading] = useState<boolean>(false);
    const nav: NavigateFunction = useNavigate();

    async function login(): Promise<void> {

        try {
            if (!email || !password) {
                return
            }
            setloading(true);
            const checkuser = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/user/login`, {
                email: email,
                password: password
            }, { withCredentials: true });
            if (checkuser.data.success === true) {
                toast.success(checkuser.data.message);
                Cookies.set("name", checkuser.data.data.name);
                Cookies.set("image", checkuser.data.data.image.url);
                nav("/");
            }
            else {
                toast.error(checkuser.data.message);
            }
        }

        catch (err: unknown) {
            toast.error(err as string)
        }

        finally {
            setloading(false);
        }
    }

    return (
        <div className="relative min-h-screen bg-yellow-50 flex items-center justify-center overflow-hidden">

            {/* 🌼 Background Flowers (VISIBLE BUT SOFT) */}
            <svg
                viewBox="0 0 200 200"
                className={"absolute bottom-20 right-10 w-48 opacity-80 float-rotate"}
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                {/* Petals */}
                <ellipse cx="100" cy="40" rx="28" ry="45" fill={"#FEF3C7"} />
                <ellipse cx="100" cy="160" rx="28" ry="45" fill={"#FEF3C7"} />
                <ellipse cx="40" cy="100" rx="45" ry="28" fill={"#FEF3C7"} />
                <ellipse cx="160" cy="100" rx="45" ry="28" fill={"#FEF3C7"} />

                <ellipse
                    cx="140"
                    cy="60"
                    rx="30"
                    ry="45"
                    transform="rotate(45 140 60)"
                    fill={"#FEF3C7"}
                />
                <ellipse
                    cx="60"
                    cy="140"
                    rx="30"
                    ry="45"
                    transform="rotate(45 60 140)"
                    fill={"#FEF3C7"}
                />

                {/* Center */}
                <circle cx="100" cy="100" r="26" fill="#FDE68A" />
            </svg>

            <svg
                viewBox="0 0 200 200"
                className={"absolute top-12 left-12 w-40 opacity-70 rotate-12 float-only"}
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                {/* Petals */}
                <ellipse cx="100" cy="40" rx="28" ry="45" fill={"#FDE68A"} />
                <ellipse cx="100" cy="160" rx="28" ry="45" fill={"#FDE68A"} />
                <ellipse cx="40" cy="100" rx="45" ry="28" fill={"#FDE68A"} />
                <ellipse cx="160" cy="100" rx="45" ry="28" fill={"#FDE68A"} />

                <ellipse
                    cx="140"
                    cy="60"
                    rx="30"
                    ry="45"
                    transform="rotate(45 140 60)"
                    fill={"#FDE68A"}
                />
                <ellipse
                    cx="60"
                    cy="140"
                    rx="30"
                    ry="45"
                    transform="rotate(45 60 140)"
                    fill={"#FDE68A"}
                />

                {/* Center */}
                <circle cx="100" cy="100" r="26" fill="#FACC15" />
            </svg>

            <svg
                viewBox="0 0 200 200"
                className={"absolute top-1/2 right-1/4 w-28 opacity-60 rotate-only"}
                xmlns="http://www.w3.org/2000/svg"
            >
                <ellipse cx="100" cy="40" rx="28" ry="45" fill={"#FACC15"} />
                <ellipse cx="100" cy="160" rx="28" ry="45" fill={"#FACC15"} />
                <ellipse cx="40" cy="100" rx="45" ry="28" fill={"#FACC15"} />
                <ellipse cx="160" cy="100" rx="45" ry="28" fill={"#FACC15"} />
                <ellipse cx="140" cy="60" rx="30" ry="45" transform="rotate(45 140 60)" fill={"#FACC15"} />
                <ellipse cx="60" cy="140" rx="30" ry="45" transform="rotate(45 60 140)" fill={"#FACC15"} />
                <circle cx="100" cy="100" r="26" fill="#FACC15" />
            </svg>

            {/* 🌸 Card */}
            <div className="relative z-10 w-full max-w-md bg-white rounded-2xl border border-[#E5E7EB] shadow-[0_20px_40px_rgba(0,0,0,0.06)] p-8">

                <h1 className="text-2xl font-semibold text-[#1F2937] text-center">
                    Welcome
                </h1>

                <p className="text-sm text-[#6B7280] text-center mt-1">
                    Your private family space
                </p>

                <div className="mt-6 space-y-4">

                    <div>
                        <label className="text-sm text-[#6B7280]">Email</label>
                        <input
                            className="mt-1 w-full px-4 py-2 rounded-lg border border-[#E5E7EB] focus:outline-none focus:ring-2 focus:ring-[#F5C451]/50"
                            placeholder="you@gmail.com"
                            onChange={(e) => setemail(e.target.value)}
                        />
                    </div>

                    <div>
                        <label className="text-sm text-[#6B7280]">Password</label>
                        <input
                            type="password"
                            className="mt-1 w-full px-4 py-2 rounded-lg border border-[#E5E7EB] focus:outline-none focus:ring-2 focus:ring-[#F5C451]/50"
                            placeholder="••••••••"
                            onChange={(e) => setpassword(e.target.value)}
                        />
                    </div>
                    <button className="w-full mt-2 bg-[#F5C451] hover:bg-[#EAB308] text-white py-2.5 rounded-lg transition font-medium"
                        onClick={login}
                    >
                        {loading ? 'Wait...' : 'Login'}
                    </button>
                </div>

                <p className="text-xs text-center text-[#9CA3AF] mt-6">
                    Made with care 💛
                </p>
                <div className="px-6 pb-5 text-center text-sm text-gray-600 mt-1.5">
                    Don't have an account?{" "}
                    <span className="text-yellow-600 hover:underline cursor-pointer">
                        <a href="/signup">Signup</a>
                    </span>
                </div>
            </div>
        </div>
    );
}
