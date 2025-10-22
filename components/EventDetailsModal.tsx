
import React from 'react';
import { DAY_NAMES_FULL } from '../constants';

interface EventDetailsModalProps {
  date: Date;
  events: string[];
  onClose: () => void;
}

const EventDetailsModal: React.FC<EventDetailsModalProps> = ({ date, events, onClose }) => {
  const formattedDate = `${DAY_NAMES_FULL[date.getUTCDay()]}, ${date.getUTCDate()} ${date.toLocaleString('default', { month: 'long', timeZone: 'UTC' })} ${date.getUTCFullYear()}`;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="event-details-title">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md" onClick={(e) => e.stopPropagation()}>
        <div className="p-6 border-b flex justify-between items-center">
          <div>
            <h3 id="event-details-title" className="text-xl font-bold text-gray-800">Kegiatan pada Tanggal Ini</h3>
            <p className="text-sm text-gray-500">{formattedDate}</p>
          </div>
           <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-200 transition-colors" aria-label="Tutup modal">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="p-6 max-h-[60vh] overflow-y-auto">
          {events.length > 0 ? (
            <div className="bg-gray-50 border border-gray-200 rounded-md p-3">
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                {events.map((event, index) => (
                  <li key={index}>{event}</li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="bg-gray-50 border border-gray-200 rounded-md p-3 text-center">
              <p className="text-sm text-gray-500">Tidak ada kegiatan terjadwal.</p>
            </div>
          )}
        </div>
        <div className="p-4 bg-gray-50 flex justify-end rounded-b-lg">
          <button onClick={onClose} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 transition">
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};

export default EventDetailsModal;
