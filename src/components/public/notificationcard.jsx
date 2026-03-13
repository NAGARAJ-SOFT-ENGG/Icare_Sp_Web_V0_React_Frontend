import React from "react";
import { X, BellDot } from "lucide-react";

export const NotificationCard = ({ notifications = [], onClose, isVisible }) => {
  return (
    <div
      className={`absolute right-14 top-10 bg-white shadow-xl rounded-lg w-80 max-h-96 overflow-hidden scroll-hide z-50 border border-gray-200
        transform transition-all duration-300 ease-in-out
        ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none scroll-hide"}
      `}
    >
      {/* Header */}
      <div className="p-4 border-b bg-gray-50 flex justify-between items-center">
        <h3 className="text-base font-semibold text-gray-800 flex items-center gap-2">
          <BellDot size={18} className="font-heading" />
          Notifications
        </h3>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-red-500 transition-colors duration-200"
          aria-label="Close"
        >
          <X size={18} />
        </button>
      </div>

      {/* Scrollable Notifications */}
      <ul className="divide-y divide-gray-100 overflow-y-auto max-h-80 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent px-2 py-1">
        {notifications.length === 0 ? (
          <li className="px-4 py-6 text-center text-sm text-gray-500">
            No new notifications
          </li>
        ) : (
          notifications.map((note, index) => (
            <li
              key={index}
              className="px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition duration-200 cursor-pointer rounded-md"
            >
              <div className="flex flex-col">
                <span className="font-heading">{note.title || "Notification"}</span>
                {note.message && (
                  <span className="font-secondary mt-0.5">{note.message}</span>
                )}
                {note.time && (
                  <span className="text-xs text-gray-400 mt-1">{note.time}</span>
                )}
              </div>
            </li>
          ))
        )}
      </ul>
    </div>
  );
};
