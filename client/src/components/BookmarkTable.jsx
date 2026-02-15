import { useState } from "react";
import { FaTrash, FaSort } from "react-icons/fa";

const BookmarkTable = ({ bookmarks, onDelete }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [sortAsc, setSortAsc] = useState(true);

  const itemsPerPage = 5;

  const sortedBookmarks = [...bookmarks].sort((a, b) =>
    sortAsc
      ? a.title.localeCompare(b.title)
      : b.title.localeCompare(a.title)
  );

  const totalPages = Math.ceil(sortedBookmarks.length / itemsPerPage);

  const displayed = sortedBookmarks.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="bg-white shadow rounded-xl p-6">

      <table className="w-full text-left">
        <thead>
          <tr className="border-b">
            <th
              className="py-3 cursor-pointer"
              onClick={() => setSortAsc(!sortAsc)}
            >
              Title <FaSort className="inline ml-2" />
            </th>
            <th>URL</th>
            <th>Date</th>
            <th className="text-center">Action</th>
          </tr>
        </thead>

        <tbody>
          {displayed.map((bookmark) => (
            <tr key={bookmark.id} className="border-b hover:bg-gray-50">
              <td className="py-3">{bookmark.title}</td>
              <td className="text-blue-600">{bookmark.url}</td>
              <td>
                {new Date(bookmark.created_at).toLocaleDateString()}
              </td>
              <td className="text-center">
                <button
                  onClick={() => onDelete(bookmark.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  <FaTrash />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination */}
      <div className="flex justify-end mt-6 space-x-3">
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            onClick={() => setCurrentPage(i + 1)}
            className={`px-3 py-1 rounded ${
              currentPage === i + 1
                ? "bg-indigo-600 text-white"
                : "bg-gray-200"
            }`}
          >
            {i + 1}
          </button>
        ))}
      </div>

    </div>
  );
};

export default BookmarkTable;
