import { useState } from "react";
import axios from 'axios';
import { toast } from 'react-toastify';
import Cookies from 'js-cookie';
import {type  NavigateFunction } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const [name, setname] = useState<string | null>(null);
  const [email, setemail] = useState<string | null>(null);
  const [password, setpassword] = useState<string | null>(null);
  const [loading, setloading] = useState<boolean>(false);
  const [img, setimg] = useState<File | null>(null);
  const [preview, setpreview] = useState<null | string>(null);
  const navigate: NavigateFunction = useNavigate();

  function setf(e: React.ChangeEvent<HTMLInputElement>) {
    if (e.target.files && e.target.files.length > 0) {
      setimg(e.target.files[0]);
      setpreview(URL.createObjectURL(e.target.files[0]))
    }
  }

  async function signup(): Promise<void> {

    try {
      if (!name || !email || !password || !img) {
        return
      }
      const formdata: FormData = new FormData();
      formdata.append("name", name);
      formdata.append("email", email);
      formdata.append("password", password);
      formdata.append("image", img);
      setloading(true);
      const adduser = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/user/signup`, formdata, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
        withCredentials: true
      })
      if (adduser.data.success === true) {
        toast.success(adduser.data.message);
        Cookies.set("name", adduser.data.user.name);
        Cookies.set("image", adduser.data.user.image.url);
        navigate("/");
      }
      else {
        toast.error(adduser.data.message);
      }

    }

    catch (err: unknown) {
      toast.error(err.message as string)
    }

    finally {
      setloading(false);
    }
  }

  return (
    <div className="relative min-h-screen bg-yellow-50 flex items-center justify-center overflow-hidden">
      {preview ? <> <div className="size-16 bg-amber-200 absolute top-5 right-20 rounded-[50%] flex justify-center items-center">
        <div className="size-14 bg-white rounded-[50%] flex justify-center items-center">
          <img src={preview} className="h-full w-full rounded-[50%]" />
        </div>
      </div></> : <></>}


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
          Hello
        </h1>

        <p className="text-sm text-[#6B7280] text-center mt-1">
          Your private family space
        </p>

        <div className="mt-6 space-y-4">

          <div>
            <label className="text-sm text-[#6B7280]">Name</label>
            <input
              className="mt-1 w-full px-4 py-2 rounded-lg border border-[#E5E7EB] focus:outline-none focus:ring-2 focus:ring-[#F5C451]/50"
              placeholder="Your name"
              onChange={(e) => setname(e.target.value)}
            />
          </div>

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

          <div>
            <label className="text-sm text-[#6B7280]">Image</label>
            <input
              type="file"
              className="mt-1 w-full px-4 py-2 rounded-lg border border-[#E5E7EB] focus:outline-none focus:ring-2 focus:ring-[#F5C451]/50"
              placeholder="select"
              onChange={setf}
            />
          </div>

          <button className="w-full mt-2 bg-[#F5C451] hover:bg-[#EAB308] text-white py-2.5 rounded-lg transition font-medium"
            onClick={signup}
          >
            {loading ? 'Wait...' : 'Signup'}
          </button>

        </div>

        <p className="text-xs text-center text-[#9CA3AF] mt-6">
          Made with care 💛
        </p>
        <div className="px-6 pb-5 text-center text-sm text-gray-600 mt-1.5">
          Already have an account?{" "}
          <span className="text-yellow-600 hover:underline cursor-pointer">
            <a href="/login">Login</a>
          </span>
        </div>
      </div>
    </div>
  )
}

export default Signup