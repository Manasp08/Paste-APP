import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeFromPastes } from "../redux/pasteSlice";
import toast from "react-hot-toast";

const Paste = () => {
  const pastes = useSelector((state) => state.paste.pastes);
  const dispatch = useDispatch();
  const [searchTerm, setSearchTerm] = useState("");

  // Filtered search
  const filteredData = pastes.filter((paste) =>
    paste.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Delete handler
  function handleDelete(pasteId) {
    dispatch(removeFromPastes(pasteId));
    toast.success("Deleted successfully!");
  }

  return (
    <div className="p-4">
      {/* Search Input */}
      <input
        type="search"
        placeholder="Search here..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full mb-4 p-2 border rounded bg-neutral-900 text-white"
      />

      {/* Paste List */}
      <div>
        {filteredData.length > 0 ? (
          filteredData.map((paste) => (
            <div
              key={paste._id}
              className="border p-3 my-3 rounded bg-neutral-800 text-white"
            >
              <div className="font-bold text-lg">{paste.title}</div>
              <div className="my-2">{paste.content}</div>

              <div className="flex flex-wrap gap-3 mt-2">
                {/* Edit */}
                <a
                  href={`/?pasteId=${paste._id}`}
                  className="px-3 py-1 bg-blue-600 rounded hover:bg-blue-500"
                >
                  Edit
                </a>

                {/* View */}
                <a
                  href={`/pastes/${paste._id}`}
                  className="px-3 py-1 bg-green-600 rounded hover:bg-green-500"
                >
                  View
                </a>

                {/* Delete */}
                <button
                  onClick={() => handleDelete(paste._id)}
                  className="px-3 py-1 bg-red-600 rounded hover:bg-red-500"
                >
                  Delete
                </button>

                {/* Copy */}
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(paste.content);
                    toast.success("Copied to clipboard!");
                  }}
                  className="px-3 py-1 bg-yellow-600 rounded hover:bg-yellow-500"
                >
                  Copy
                </button>

                {/* Share */}
                <button
                  onClick={() => {
                    const shareUrl = `${window.location.origin}/pastes/${paste._id}`;
                    navigator.clipboard.writeText(shareUrl);
                    toast.success("Link copied to clipboard 📋");
                  }}
                  className="px-3 py-1 bg-purple-600 rounded hover:bg-purple-500"
                >
                  Share
                </button>
              </div>

              <div className="text-sm text-gray-400 mt-2">
                {new Date(paste.createdAt).toLocaleString()}
              </div>
            </div>
          ))
        ) : (
          <div className="text-gray-400">No pastes found.</div>
        )}
      </div>
    </div>
  );
};

export default Paste;
