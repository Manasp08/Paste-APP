import React from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";

const ViewPaste = () => {
  const { id } = useParams(); // get paste id from URL
  const pastes = useSelector((state) => state.paste.pastes);

  // Find the paste with matching id
  const paste = pastes.find((p) => p._id === id);

  if (!paste) {
    return (
      <div className="p-6 text-center text-gray-400">
        ❌ Paste not found.
      </div>
    );
  }

  return (
    <div className="min-h-screen flex justify-center items-center px-4">
      <div className="w-full max-w-3xl bg-neutral-900 text-white p-6 rounded-lg shadow-lg">
        {/* Title */}
        <h1 className="text-2xl font-bold mb-4">{paste.title}</h1>

        {/* Content */}
        <pre className="bg-neutral-800 p-4 rounded overflow-x-auto whitespace-pre-wrap">
          {paste.content}
        </pre>

        {/* Buttons */}
        <div className="flex gap-4 mt-6">
          <button
            onClick={() => {
              navigator.clipboard.writeText(paste.content);
              toast.success("Copied to clipboard!");
            }}
            className="px-4 py-2 bg-yellow-600 rounded hover:bg-yellow-500"
          >
            Copy
          </button>

          <button
            onClick={() => {
              const shareUrl = `${window.location.origin}/pastes/${paste._id}`;
              navigator.clipboard.writeText(shareUrl);
              toast.success("Link copied to clipboard 📋");
            }}
            className="px-4 py-2 bg-purple-600 rounded hover:bg-purple-500"
          >
            Share
          </button>
        </div>

        {/* Date */}
        <div className="mt-4 text-sm text-gray-400">
          Created: {new Date(paste.createdAt).toLocaleString()}
        </div>
      </div>
    </div>
  );
};

export default ViewPaste;
