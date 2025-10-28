import React from "react";
import { PlusIcon } from "lucide-react";
import { NavLink } from "react-router-dom";

const NoNotes = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center space-y-6 bg-base-200 rounded-xl shadow-inner">
      {/* Message */}
      <h2 className="text-2xl font-semibold text-base-content">
        Looks like you don't have any notes
      </h2>

      {/* Create Button */}
      <NavLink
        to="/create"
        className="btn btn-primary gap-2 px-6 flex items-center"
      >
        <PlusIcon className="size-5" />
        Create
      </NavLink>
    </div>
  );
};

export default NoNotes;
