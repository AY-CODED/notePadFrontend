import React, { useState } from 'react';
import { PlusCircle } from 'lucide-react';

const NoteForm = ({ onNoteAdded }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !content) return;
    
    setLoading(true);
    await onNoteAdded({ title, content });
    setTitle('');
    setContent('');
    setLoading(false);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 mb-8">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Create New Note</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <input
            type="text"
            placeholder="Title"
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>
        <div className="mb-4">
          <textarea
            placeholder="Write your note here..."
            rows="4"
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          ></textarea>
        </div>
        <button
          type="submit"
          disabled={loading}
          className="flex items-center justify-center w-full sm:w-auto px-6 py-2 font-bold text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none disabled:opacity-50"
        >
          <PlusCircle className="h-5 w-5 mr-2" />
          {loading ? 'Adding...' : 'Add Note'}
        </button>
      </form>
    </div>
  );
};

export default NoteForm;
