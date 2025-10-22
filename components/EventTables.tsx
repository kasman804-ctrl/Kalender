
import React from 'react';
import type { SemesterData } from '../types';

const SemesterTable: React.FC<{ data: SemesterData }> = ({ data }) => (
  <div className="bg-white rounded-lg shadow-lg overflow-hidden border-2 border-black">
    <div className="bg-orange-500 p-2 text-center font-bold text-white">
      {data.title}
    </div>
    <table className="w-full">
      <thead className="bg-orange-200">
        <tr className="border-t-2 border-black">
          <th className="p-2 border-b-2 border-r-2 border-black text-center font-semibold text-black">TANGGAL</th>
          <th className="p-2 border-b-2 border-black text-center font-semibold text-black">KETERANGAN</th>
        </tr>
      </thead>
      <tbody>
        {data.events.map((event, index) => (
          <tr key={index} className="border-t border-gray-300">
            <td className="p-2 border-r-2 border-black whitespace-nowrap text-black text-left">{event.date}</td>
            <td className="p-2 text-black text-left">{event.description}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

interface EventTablesProps {
  ganjilData: SemesterData;
  genapData: SemesterData;
}

const EventTables: React.FC<EventTablesProps> = ({ ganjilData, genapData }) => {
  return (
    <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
      <SemesterTable data={ganjilData} />
      <SemesterTable data={genapData} />
    </div>
  );
};

export default EventTables;
