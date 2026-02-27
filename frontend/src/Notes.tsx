import { useEffect, useState } from "react";
import { Heart, MessageCircle, MoreHorizontal, X, Trash, HandHeart, Flower } from "lucide-react";
import axios from "axios";
import Cookies from "js-cookie";
import { toast } from 'react-toastify';
import { formatDistanceToNow } from "date-fns";

 export default function Notes() {
  const [open, setopen] = useState<boolean>(true);
  const [notes, setnotes] = useState<Array<any>>([]);
  const [value, setvalue] = useState<boolean | undefined>(undefined);
  const [post, setpost] = useState<string>("");
  const [loading, setloading] = useState<boolean>(false);
  const [us, setus] = useState<boolean>(false);
  const name = Cookies.get("name");
  const image = Cookies.get("image");
  const reactions = [
    {
      type: "love",
      icon: Heart,
      color: "red",
      activeColor: "#dc2626",
    }
  ];

  useEffect(() => {
    async function fetch() {
      try {
        const fetch = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/notes/fetch`);
        // const find = fetch.data.data.some((el, i) => el.name === name);
        // setvalue(find);
        setnotes([...fetch.data.data])
    
      }

      catch (err: unknown) {
        toast.error(err as string);
      }
    }
    fetch();
  }, [])

  useEffect(() => {
    if (notes.length === 0) {
      setvalue(false)
    }
    else {
      setvalue(true);
    }
  }, [notes])

  async function addnotes() {
    setloading(true)
    if (post.length < 1) {
      return
    }
    try {
      const add = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/notes/add`, {
        name: name,
        image: image,
        post: post
      });
      if (add.data.success === true) {
        toast.success(add.data.message);
        setnotes([...add.data.data])
     
      }
      else {
        toast.error(add.data.message);
      }
    }
    catch (err: unknown) {
      toast.error(err as string);
    }
    finally {
      setloading(false)
    }
  }

  async function delnot(id: string) {
    try {
      const del = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/notes/delete`, {
        id: id
      });
      if (del.data.success === true) {
        toast.success(del.data.message);
        setnotes([...del.data.data]);
      }
      else {
        toast.error(del.data.message);
      }
    }
    catch (err: unknown) {
      toast.error(err as string);
    }
  }

  async function addreaction(type: string, id: string) {
    try {
      const image = Cookies.get("image");
      const add = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/notes/addreact`, {
        name: name,
        id: id,
        type: type,
        image: image
      });
      if(add.data.success === true) {
        toast.success(add.data.message);
        setnotes([...add.data.data]) 
      }
      else {
        toast.error(add.data.message);
      }
    }

    catch (err: unknown) {
      toast.error(err as string);
    }
  }

  async function removereaction(id: string, pid: string, type: string) {
    try {
      const remove = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/notes/remove`, {
        id: id,
        pid: pid,
        type: type
      });
      if (remove.data.success === true) {
        toast.success(remove.data.message)
        setnotes([...remove.data.data])
      }
      else {
        toast.error(remove.data.message)
      }
    }

    catch (err) {
      toast.error(err as string);
    }
  }

  return (

    <div className="min-h-screen px-4 pt-7 md:px-10 py-8  ">
      {/* Empty state text */}
      <p className="text-center text-black mb-8">
        {value === true ? "" : "No notes yet. Write first one 🧡"}
      </p>

     

      {/* Main layout */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 ">
        <div className={`bg-white border relative border-[#EDE5DC] rounded-xl p-5 shadow-sm h-fit ${open === true ? '' : 'hidden'}`}>
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-medium text-[#2E2E2E]">Write a Note</h3>
            <X size={18} className="text-gray-400" onClick={() => setopen(!open)} />
          </div>

          <textarea
            placeholder="Share your thoughts..."
            className="w-full h-40 border border-[#EDE5DC] rounded-lg p-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[#FFE8B0]"
            onChange={(e) => setpost(e.target.value)}
          />
          <svg
            viewBox="0 0 200 200"
            className={" bottom-0 left-0 w-28 opacity-60 z-10  absolute"}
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

          <button
            onClick={addnotes}
            className="mt-5 w-full bg-[#F5C451] hover:bg-[#F2BA3C] transition text-[#2E2E2E] font-medium py-2 rounded-full">
            {loading ? "Posting..." : "Post Note"}
          </button>
        </div>

        {/* NOTES FEED */}
        <div className="lg:col-span-2 space-y-6 ">
          {notes.map((el, i) => {
            return <div key={i} className="bg-white border border-[#EDE5DC] rounded-xl p-5 shadow-sm">
              <div className="flex justify-between">
                <div className="flex gap-3">
                  <img
                    src={el.image}
                    className="w-10 h-10 rounded-full"
                  />
                  <div>
                    <p className="font-medium text-[#2E2E2E]">{el.name}</p>
                    <p className="text-xs text-[#7A7A7A]">{formatDistanceToNow(new Date(el.createdAt), { addSuffix: true })}</p>
                  </div>
                </div>

              </div>

              <p className="mt-4 text-[#2E2E2E] leading-relaxed">
                {el.post}
              </p>

              <div className="mt-4 flex justify-between text-sm text-[#7A7A7A] items-center">
               {/* <div className="flex  items-center bg-amber-200 p-2 justify-between"> */}
                {reactions.map((e, id) => {
                  return <div className="" 
                  key={id}>
                    <e.icon color={e.color} fill={el?.reactions[i]?.name === name && el?.reactions[i]?.type === e.type ? e.color : 'white'}
                      onClick={el?.reactions[i]?.name === name && el?.reactions[i]?.type === e.type ? () => removereaction(el.reactions[i]._id, el._id, el.reactions[i].type) :
                        () => addreaction(e.type, el._id)}
                      // onMouseEnter={() => console.log(el?.reactions[id]?.name)}
                    />
                  </div>
                })}
               
              {/* </div> */}
                <div className="w-full flex justify-end" color="grey"
                  onClick={() => delnot(el._id)}
                ><Trash /></div>
              </div>

            </div>
          })}

        </div>

        {/* WRITE NOTE PANEL */}

      </div>

      {/* Floating Button */}
      <button className="fixed bottom-6 right-6 bg-[#F5C451] w-16 h-16 rounded-full shadow-lg flex flex-col items-center justify-center hover:scale-105 transition"
        onClick={() => setopen(!open)}
      >
        <span className="text-3xl">{open === true ? <><X /></> : <>+</>}</span>
      </button>
      </div>
   
  );
}
