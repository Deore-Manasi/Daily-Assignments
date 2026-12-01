import type { ReactNode } from "react";
import "./Table.css";

// Defines the structure of each column
export interface TableColumn<T> {
  header: string;
  accessor: keyof T;
  render?: (row: T) => ReactNode;
}

// Defines the props of our reusable Table
interface TableProps<T> {
  columns: TableColumn<T>[];
  data: T[];
  getRowKey: (row: T) => string | number;
  emptyMessage?: string;
}

function Table<T extends object>({
  columns,
  data,
  getRowKey,
  emptyMessage = "No records found.",
}: TableProps<T>) {
  return (
    <div className="common-table-wrapper">
      <table className="common-table">
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={String(column.accessor)}>{column.header}</th>
            ))}
          </tr>
        </thead>

        <tbody>
          {data.length > 0 ? (
            data.map((row) => (
              <tr key={getRowKey(row)}>
                {columns.map((column) => (
                  <td key={String(column.accessor)}>
                    {column.render
                      ? column.render(row)
                      : String(row[column.accessor] ?? "-")}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length} className="empty-table">
                {emptyMessage}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Table;
