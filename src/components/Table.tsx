import React from 'react';

interface Column {
  header: string;
  key: string;
}

interface TableProps {
  columns: Column[];
  data: Record<string, any>[];
}

const Table: React.FC<TableProps> = ({ columns, data }) => {
  return (
    <table className="min-w-full bg-white">
      <thead>
        <tr>
          {columns.map((column) => (
            <th key={column.key} className="py-2 px-4 border-b-2 border-gray-300 text-left leading-4 text-blue-500 tracking-wider">{column.header}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, idx) => (
          <tr key={idx} className="hover:bg-gray-100">
            {columns.map((column) => (
              <td key={column.key} className="py-2 px-4 border-b border-gray-300 text-sm">
                {row[column.key]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default Table;
