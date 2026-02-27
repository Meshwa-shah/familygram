import { useState, useEffect } from "react";
import { Lock, MailOpen, ArrowLeft, PenLine, Trash, Heart } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import axios from 'axios';
import Cookies from "js-cookie";
import { toast } from 'react-toastify';

type Letter = {
  _id: string;
  title: string;
  from: string;
  to: string;
  createdAt: string;
  openAt?: string;
  islocked: boolean;
  content: string;
};


export default function Letters() {
  const [activeLetter, setActiveLetter] = useState<Letter | null>(null);
  const [letters, setletters] = useState<Array<Letter>>([]);
  const [writing, setWriting] = useState(false);
  const [title, settitle] = useState<string>("");
  const [to, seto] = useState<string>("");
  const [content, setcontent] = useState<string>("");
  const [openat, setopenat] = useState<string>("");
  console.log(openat);

  useEffect(() => {
    async function fetch() {
      try {
        const letter = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/letter/fetch`);
        setletters([...letter.data.data])
      }
      catch (err: unknown) {
        toast.error(err as string);
      }
    }
    fetch();
  }, [])

  async function addletter() {
    try {
      const from = Cookies.get("name");
      const add = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/letter/add`, {
        title: title,
        to: to,
        from: from,
        content: content,
        openat: openat
      });
      if (add.data.success === true) {
        toast.success(add.data.message);
        setletters([...add.data.data]);
      }
      else {
        toast.error(add.data.message);
      }
    }

    catch (err: unknown) {
      toast.error(err as string);
    }
    finally {
      setWriting(false);
    }
  }



  // ---------------- WRITE LETTER VIEW ----------------
  if (writing) {
    return (
      <div className="min-h-screen app-bg px-4 py-8 flex justify-center">
        <div className="max-w-2xl w-full bg-white rounded-3xl border border-gray-400 shadow-md p-6 md:p-10 letter-open">

          <button
            onClick={() => setWriting(false)}
            className="flex items-center gap-2 text-sm text-gray-600 mb-6"
          >
            <ArrowLeft size={18} /> Back to Letters
          </button>

          <h1 className="text-2xl font-semibold text-gray-800 mb-6">
            Write a Letter ✍️
          </h1>

          <div className="space-y-4">
            <input
              placeholder="Letter title"
              className="w-full border rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-yellow-300 outline-none"
              value={title}
              onChange={(e) =>
                settitle(e.target.value)
              }
            />

            <input
              placeholder="To"
              className="w-full border rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-yellow-300 outline-none"
              value={to}
              onChange={(e) =>
                seto(e.target.value)
              }
            />

            <textarea
              rows={8}
              placeholder="Write your letter here..."
              className="w-full border rounded-xl px-4 py-3 text-sm leading-relaxed focus:ring-2 focus:ring-yellow-300 outline-none"
              value={content}
              onChange={(e) =>
                setcontent(e.target.value)
              }
            />

            <input
              type="date"
              className="w-full border rounded-xl px-4 py-3 text-sm"
              value={openat}
              onChange={(e) =>
                setopenat(e.target.value)
              }
            />

            <button
              onClick={addletter}
              className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-medium py-3 rounded-full transition"
            >
              Send Letter 💌
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ---------------- OPENED LETTER VIEW ----------------
  if (activeLetter) {
    return (
      <div className="min-h-screen px-4 py-6 app-bg">
        <div className="max-w-3xl mx-auto bg-white rounded-3xl border border-gray-400 shadow-md p-6 md:p-10 letter-open">

          <button
            onClick={() => setActiveLetter(null)}
            className="flex items-center gap-2 text-sm text-gray-600 mb-6"
          >
            <ArrowLeft size={18} /> Back to Letters
          </button>

          <div className="mb-6 letter-content">
            <h1 className="text-2xl font-semibold text-gray-800">
              {activeLetter.title}
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              From <span className="font-medium">{activeLetter.from}</span> ·{" "}
              {formatDistanceToNow(new Date(activeLetter.createdAt), {
                addSuffix: true,
              })}
            </p>
          </div>

          <div className="whitespace-pre-line text-gray-700 leading-relaxed text-[15px] letter-content">
            {activeLetter.content}
          </div>
        </div>
      </div>
    );
  }

  // ---------------- LETTERS LIST VIEW ----------------
  return (

    <div className="min-h-screen px-4 py-10 app-bg">

      <div className="max-w-4xl mx-auto">

        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-semibold text-gray-800">
            Letters 💌
          </h1>

          <button
            onClick={() => setWriting(true)}
            className="flex items-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-black px-5 py-2 rounded-full text-sm font-medium transition"
          >
            <PenLine size={16} /> Write Letter
          </button>
        </div>
        {letters.length === 0 ? <><div className="w-full text-center">No letters yet. Add first one 🧡</div></> : <>
          <div className="grid gap-4 relative">
            {letters.map((letter) => (
              <div
                key={letter._id}
                className="bg-white rounded-2xl p-5 flex items-center justify-between border border-gray-400 shadow-md"
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${letter.islocked
                      ? "bg-gray-100 text-gray-400"
                      : "bg-yellow-100 text-yellow-600"
                      }`}
                  >
                    {letter.islocked ? <Lock size={18} /> : <MailOpen size={18} />}
                  </div>

                  <div>
                    <p className="font-medium text-gray-800">
                      {letter.title}
                    </p>
                    <p className="text-sm text-gray-500">
                      From {letter.from}
                    </p>

                    {letter.islocked && letter.openAt && (
                      <p className="text-xs text-gray-400 mt-1">
                        Opens{" "}
                        {formatDistanceToNow(new Date(letter.openAt), {
                          addSuffix: true,
                        })}
                      </p>
                    )}
                    <div className="flex items-center gap-5 px-4 py-3 absolute right-8 -bottom-3.5 h-7 rounded-xl bg-blue-200">
                      <Heart size={18} fill="true" />
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => {
                    if (!letter.islocked) {
                      setTimeout(() => setActiveLetter(letter), 120);
                    }
                  }}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition ${letter.islocked
                    ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                    : "bg-yellow-400 hover:bg-yellow-500 text-black"
                    }`}
                >
                  {letter.islocked ? "Locked" : "Open"}
                </button>
            
              </div>
               
            ))}
          </div>
        </>}
      </div>
    </div>
  );
}