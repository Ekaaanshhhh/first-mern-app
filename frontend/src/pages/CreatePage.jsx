import { ArrowLeftIcon } from 'lucide-react';
import React from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import axios from "axios"
import api from '../lib/axios.js';

const CreatePage = () => {
  const [title, setTitle] = React.useState('');
  const [content, setContent] = React.useState('');
  const [isloading, setisLoading] = React.useState(false);
  const navigate = useNavigate();

  const  handleSubmit = async (e) => {
    e.preventDefault();
      if(!title.trim() || !content.trim())
      {
        toast.error("Both the fields are required");
        return;
      }
      setisLoading(true);
      try {
        await api.post(`/notes`,{title,content});
        toast.success("Created successfully");
        navigate("/")
      } catch (error) {
        console.log("Error while creating note",error);
        toast.error("Error creating the note");
      }finally{
        setisLoading(false);
      }
  };

  return (
    <div className="min-h-screen bg-base-200 flex items-center justify-center">
      <div className="w-full max-w-2xl bg-base-100 shadow-xl rounded-2xl p-8">
        {/* Header / Back Button */}
        <div className="flex items-center justify-between mb-8">
          <Link to="/" className="btn btn-ghost gap-2">
            <ArrowLeftIcon className="size-5" />
            Back to Notes
          </Link>
          <h2 className="text-2xl font-semibold">Create Note</h2>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title Field */}
          <div className="form-control">
            <label className="label">
              <span className="label-text font-medium">Title</span>
            </label>
            <input
              type="text"
              placeholder="Enter note title"
              className="input input-bordered w-full"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          {/* Content Field */}
          <div className="form-control">
            <label className="label">
              <span className="label-text font-medium">Content</span>
            </label>
            <textarea
              placeholder="Write your note content..."
              className="textarea textarea-bordered w-full h-40 resize-none"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            ></textarea>
          </div>

          {/* Submit Button */}
          <div className="card-actions justify-end pt-4">
            <button
              type="submit"
              className="btn btn-primary px-6"
              disabled={isloading}
            >
              {isloading ? 'Creating...' : 'Create Note'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreatePage;
