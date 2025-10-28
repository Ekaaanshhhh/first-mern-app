import React, { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import { LoaderIcon, ArrowLeftIcon, Trash2Icon } from 'lucide-react';

const NoteDetailPage = () => {
  const [loading, setLoading] = useState(false);
  const [note, setNote] = useState(null);
  const navigate = useNavigate();
  const { id } = useParams();

  // Fetch Note by ID
  useEffect(() => {
    const fetchNote = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`http://localhost:8000/api/notes/${id}`);
        setNote(res.data);
        console.log(res.data);
      } catch (error) {
        toast.error('Error fetching note');
        console.error('Error fetching the note:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchNote();
  }, [id]);

  // Delete Note
  const handleDelete = async () => {
    try {
      await axios.delete(`http://localhost:8000/api/notes/${id}`);
      toast.success('Note deleted successfully');
      navigate('/');
    } catch (error) {
      toast.error('Failed to delete note');
      console.error('Error deleting note:', error);
    }
  };

  // Loader
  if (loading) {
    return (
      <div className="min-h-screen bg-base-200 flex items-center justify-center">
        <LoaderIcon className="animate-spin size-10 text-primary" />
      </div>
    );
  }

  // Main Content
  return (
    <div className="min-h-screen bg-base-200">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <Link to="/" className="btn btn-ghost gap-2">
              <ArrowLeftIcon className="h-5 w-5" />
              Back to Notes
            </Link>
            <button
              onClick={handleDelete}
              className="btn btn-error btn-outline gap-2"
            >
              <Trash2Icon className="h-5 w-5" />
              Delete Note
            </button>
          </div>

          {/* Note Form */}
          {note ? (
            <div className="card bg-base-100 shadow-xl border border-base-300">
              <div className="card-body space-y-6">
                {/* Title */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium">Title</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Note title"
                    className="input input-bordered w-full"
                    value={note.title}
                    onChange={(e) =>
                      setNote({ ...note, title: e.target.value })
                    }
                  />
                </div>

                {/* Content */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium">Content</span>
                  </label>
                  <textarea
                    placeholder="Write your note..."
                    className="textarea textarea-bordered w-full h-60 resize-none"
                    value={note.content}
                    onChange={(e) =>
                      setNote({ ...note, content: e.target.value })
                    }
                  ></textarea>
                </div>

                {/* Timestamp */}
                <p className="text-sm text-base-content/60 text-right italic">
                  Last updated: {new Date(note.updatedAt).toLocaleString()}
                </p>
              </div>
            </div>
          ) : (
            <p className="text-center text-base-content/70">Note not found.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default NoteDetailPage;
