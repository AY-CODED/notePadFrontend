import React from 'react';
import { Calendar } from 'lucide-react';

const NoteCard = ({ note }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <h3 className="text-lg font-semibold text-gray-900 mb-2">{note.title}</h3>
      <p className="text-gray-600 mb-4 whitespace-pre-wrap">{note.content}</p>
      <div className="flex items-center text-xs text-gray-400">
        <Calendar className="h-3 w-3 mr-1" />
        <span>{note.createdAt ? formatDate(note.createdAt) : 'Recently created'}</span>
      </div>
    </div>
  );
};

export default NoteCard;
