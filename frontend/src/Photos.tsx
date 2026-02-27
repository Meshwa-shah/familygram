import { useEffect, useState } from "react";
import {
  Image as ImageIcon,
  Heart,
  Flower,
  HandHeart,
  SendHorizonal, Trash, MessageCircle, X
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { toast } from "react-toastify";
import axios from "axios";
import Cookies from "js-cookie";

export default function Photos() {
  const [img, setimg] = useState<File | null>(null);
  const [caption, setcaption] = useState<string | null>(null);
  const [imagePreview, setImagePreview] = useState<null | string>(null);
  const [posts, setposts] = useState<Array<any>>([]);
  const [loading, setloading] = useState<boolean>(false);
  const [openComments, setOpenComments] = useState(false);
  const [activePostId, setActivePostId] = useState<string | null>(null);
  const [comments, setComments] = useState<any[]>([]);
  const [commentText, setCommentText] = useState("");
  const name = Cookies.get("name");
  const profile = Cookies.get("image");
  console.log(activePostId);

  function setf(e: React.ChangeEvent<HTMLInputElement>) {
    if (e.target.files && e.target.files.length > 0) {
      setimg(e.target.files[0]);
      setImagePreview(URL.createObjectURL(e.target.files[0]))
    }
  }

  useEffect(() => {
    async function fetch() {
      try {
        const fetchimg = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/photos/fetch`);
        setposts([...fetchimg.data.data]);
        console.log(posts)
      }

      catch (err: unknown) {
        toast.error(err as string)
      }
    }

    fetch();
  }, [openComments])

  useEffect(() => {
    if (!activePostId) return;

    axios
      .post(`${import.meta.env.VITE_BACKEND_URL}/photos/fetchcmt`, {
        id: activePostId
      })
      .then((res) => setComments([...res.data.data.comments]))
      .catch(() => toast.error("Failed to load comments"));
  }, [activePostId]);

  async function addimage() {
    try {
      if (!img || !caption || !name || !profile) {
        return
      }
      setloading(true);
      const formdata: FormData = new FormData();
      formdata.append("name", name);
      formdata.append("image", img);
      formdata.append("profile", profile);
      formdata.append("caption", caption);
      const addimage = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/photos/add`, formdata, {
        headers: {
          "Content-Type": "multipart/form-data",
        }
      });
      if (addimage.data.success === true) {
        toast.success(addimage.data.message);
        setposts([...addimage.data.data])
      }
      else {
        toast.error(addimage.data.message);
      }
    }

    catch (err: unknown) {
      toast.error(err as string);
    }
    finally {
      setloading(false);
      setImagePreview(null);
    }
  }

  async function delphoto(id: string) {
    try {
      const del = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/photos/delete`, {
        id: id
      });
      if (del.data.success === true) {
        toast.success(del.data.message);
        setposts([...del.data.data]);
      }
      else {
        toast.error(del.data.message);
      }
    }

    catch (err: unknown) {
      toast.error(err as string);
    }
  }

  async function addComment() {
    if (!commentText || !activePostId) return;

    const res = await axios.post(
      `${import.meta.env.VITE_BACKEND_URL}/photos/comment`,
      {
        name: name,
        image: profile,
        comment: commentText,
        id: activePostId
      }
    );

    setComments([...res.data.data.comments]);
    setCommentText("");
  }

  async function addreaction(type: string, id: string) {
    try {
      const image = Cookies.get("image");
      const add = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/photos/addreact`, {
        name: name,
        id: id,
        type: type,
        image: image
      });
      if (add.data.success === true) {
        toast.success(add.data.message);
        setposts([...add.data.data])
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
      const remove = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/photos/remove`, {
        id: id,
        pid: pid,
        type: type
      });
      if (remove.data.success === true) {
        toast.success(remove.data.message)
        setposts([...remove.data.data]);
      }
      else {
        toast.error(remove.data.message)
      }
    }

    catch (err) {
      toast.error(err as string);
    }
  }
  const reactions = [
    {
      type: "love",
      icon: Heart,
      color: "red",
      activeColor: "#dc2626",
    }
  ];


  return (
    <div>
      {!openComments ? <>
        <div className="min-h-screen px-4 pt-10 md:px-10 py-8 ">
          <div className="max-w-2xl mx-auto space-y-8">

            {/* Create Post */}
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5">
              <h2 className="text-sm font-semibold text-gray-700 mb-3">
                Create Post
              </h2>

              <textarea
                onChange={(e) => setcaption(e.target.value)}
                placeholder="Write something for your family..."
                className="w-full resize-none rounded-xl border border-gray-200 p-4 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-300"
                rows={3}
              />

              {imagePreview && (
                <img
                  src={imagePreview}
                  alt="preview"
                  className="mt-4 rounded-xl max-h-64 w-full object-cover"
                />
              )}

              <div className="flex items-center justify-between mt-4">
                <label className="flex items-center gap-2 text-sm font-medium text-yellow-600 cursor-pointer">
                  <ImageIcon size={18} />
                  Add Photo
                  <input
                    type="file"
                    className="hidden"
                    onChange={setf}
                  />
                </label>
                {loading ? <span className="bg-yellow-400 hover:bg-yellow-500 transition text-black font-semibold px-6 py-2 rounded-full shadow">...</span> : <>
                  <button
                    onClick={addimage}
                    className="bg-yellow-400 hover:bg-yellow-500 transition text-black font-semibold px-6 py-2 rounded-full shadow">
                    <SendHorizonal color="white" />
                  </button>
                </>}
              </div>
            </div>

            {/* Feed */}
            {posts.length === 0 ? <div className="w-full text-center">No photos yet. Add first one 🧡</div> : <>{posts.map((post, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden"
              >
                {/* Header */}
                <div className="flex items-center justify-between p-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={post.profile}
                      className="w-10 h-10 rounded-full object-cover"
                      alt="avatar"
                    />
                    <div>
                      <p className="text-sm font-semibold text-gray-800">
                        {post.name}
                      </p>
                      <p className="text-xs text-gray-500">{formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}</p>
                    </div>
                  </div>
                  <Trash className="text-gray-400"
                    onClick={() => delphoto(post._id)}
                  />
                </div>

                {/* Image */}
                <img
                  src={post.image.url}
                  alt="post"
                  className="w-full max-h-105 object-cover"
                />

                {/* Reactions */}

                <div className="flex items-center gap-6 px-4 py-3">
                  {reactions.map((e, id) => {
                    return <div className="" key={id}>
                      <e.icon color={e.color} fill={post?.reactions[i]?.name === name && post?.reactions[i]?.type === e.type ? e.color : 'white'}
                        onClick={post?.reactions[i]?.name === name && post?.reactions[i]?.type === e.type ? () => removereaction(post.reactions[i]._id, post._id, post.reactions[i].type) :
                          () => addreaction(e.type, post._id)}
                      />
                    </div>

                  })}
                </div>

                {/* Caption */}
                <div className="px-4 pb-1 text-sm text-gray-800">
                  <span className="font-semibold">{post.name}</span>{" "}
                  {post.caption}
                </div>
                <div className="px-4 py-2 pb-3 text-black flex justify-end items-center gap-1">
                  <p className="text-black text-[19px]">({post.comments.length})</p>
                  <MessageCircle size={18}
                    onClick={() => {
                      setActivePostId(post._id);
                      setOpenComments(true);
                    }}

                  />
                </div>
              </div>
            ))}</>}
          </div>
        </div></>
        : <>
          <div className="min-h-screen bg-white flex flex-col">

            {/* Header */}
            <div className="border-b px-4 py-3 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-gray-800">
                Comments
              </h2>
              <button
                onClick={() => setOpenComments(false)}
                className="text-sm text-gray-500 hover:text-black"
              >
                Close
              </button>
            </div>

            {/* Comments List */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-6">
              {comments.length === 0 ? (
                <p className="text-center text-lg text-black font-bold">
                  No comments yet. Be the first 💬
                </p>
              ) : (
                comments.map((c) => (
                  <div key={c._id} className="flex gap-3">

                    {/* Profile */}
                    <img
                      src={c.image}
                      className="w-9 h-9 rounded-full object-cover"
                      alt="profile"
                    />

                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-gray-900">
                          {c.name}
                        </span>
                        <span className="text-xs text-gray-400">
                          {formatDistanceToNow(new Date(c.createdAt), {
                            addSuffix: true,
                          })}
                        </span>
                      </div>

                      <p className="text-sm text-gray-800  leading-relaxed">
                        {c.comment}
                      </p>

                      {/* Actions (future-proof) */}
                    
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Comment Input */}
            <div className="border-t px-4 py-3 bg-white sticky bottom-0">
              <div className="flex items-center gap-2">
                <input
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Write a comment..."
                  className="flex-1 border border-gray-300 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
                />
                <button
                  onClick={addComment}
                  disabled={!commentText.trim()}
                  className="bg-yellow-300 hover:bg-yellow-500  text-black text-sm font-medium px-4 py-2 rounded-full transition"
                >
                  Post
                </button>
              </div>
            </div>

          </div>
        </>}
    </div>
  );
}
