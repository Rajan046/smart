import { useState, useEffect } from "react";
import axios from "axios";
import io from "socket.io-client";
import { motion } from "framer-motion";
import toast, { Toaster } from "react-hot-toast";
import {
  FaSignOutAlt,
  FaUserCircle,
  FaSearch,
  FaBookmark,
  FaBars,
} from "react-icons/fa";
import BookmarkForm from "../components/BookmarkForm";
import BookmarkTable from "../components/BookmarkTable";

const ENDPOINT = "http://localhost:5000";

const Dashboard = ({ user }) => {
  const [bookmarks, setBookmarks] = useState([]);
  const [socket, setSocket] = useState(null);
  const [search, setSearch] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // SOCKET
  useEffect(() => {
    const newSocket = io(ENDPOINT, { withCredentials: true });
    setSocket(newSocket);
    newSocket.emit("join", user.google_id || user.id);
    return () => newSocket.close();
  }, [user]);

  useEffect(() => {
    if (!socket) return;

    socket.on("bookmark_added", (newBookmark) => {
      setBookmarks((prev) => [newBookmark, ...prev]);
      toast.success("Bookmark added successfully!");
    });

    socket.on("bookmark_deleted", (id) => {
      setBookmarks((prev) => prev.filter((b) => b.id !== id));
      toast.success("Bookmark deleted");
    });

    return () => {
      socket.off("bookmark_added");
      socket.off("bookmark_deleted");
    };
  }, [socket]);

  useEffect(() => {
    fetchBookmarks();
  }, []);

  const fetchBookmarks = async () => {
    const res = await axios.get("/api/bookmarks");
    setBookmarks(res.data);
  };

  const addBookmark = async (bookmark) => {
    await axios.post("/api/bookmarks", bookmark);
  };

  const deleteBookmark = async (id) => {
    await axios.delete(`/api/bookmarks/${id}`);
  };

  const handleLogout = () => {
    window.open("http://localhost:5000/auth/logout", "_self");
  };

  const filteredBookmarks = bookmarks.filter((b) =>
    b.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex min-h-screen bg-gray-100">

      <Toaster position="top-right" />

      {/* Collapsible Sidebar */}
      <motion.aside
        animate={{ width: sidebarOpen ? 250 : 80 }}
        className="bg-white shadow-lg p-6 hidden md:flex flex-col"
      >
        <div className="flex justify-between items-center mb-10">
          {sidebarOpen && (
            <h1 className="text-xl font-bold text-indigo-600">
              Smart Bookmark
            </h1>
          )}
          <FaBars
            className="cursor-pointer"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          />
        </div>

        <div className="flex items-center space-x-3 text-gray-700 font-semibold">
          <FaBookmark />
          {sidebarOpen && <span>Bookmarks</span>}
        </div>
      </motion.aside>

      {/* Main Section */}
      <div className="flex-1">

        {/* Topbar */}
        <header className="bg-white shadow-sm px-8 py-4 flex justify-between items-center">
          <div className="flex items-center bg-gray-100 px-4 py-2 rounded-lg w-full max-w-md">
            <FaSearch className="text-gray-400 mr-3" />
            <input
              type="text"
              placeholder="Search bookmarks..."
              className="bg-transparent outline-none w-full"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="flex items-center space-x-6">
            {user?.profile_pic ? (
              <img
                src={user.profile_pic}
                alt="Profile"
                className="w-10 h-10 rounded-full"
              />
            ) : (
              <FaUserCircle className="text-3xl text-gray-500" />
            )}

            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg transition"
            >
              <FaSignOutAlt className="mr-2 inline" />
              Logout
            </button>
          </div> 
        </header>

        {/* Content */}
        <main className="p-8">

          {/* Animated Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <BookmarkForm onAdd={addBookmark} />
          </motion.div>

          <div className="mt-10">
            <BookmarkTable
              bookmarks={filteredBookmarks}
              onDelete={deleteBookmark}
            />
          </div>

        </main>
      </div>
    </div>
  );
};

export default Dashboard;
