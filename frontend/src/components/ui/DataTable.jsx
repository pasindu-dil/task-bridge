/**
 * Simple responsive table.
 * columns: [{ key, header, render?: (row) => node, className? }]
 */
export default function DataTable({ columns, rows, rowKey = 'id', onRowClick, empty = 'Nothing to show yet.' }) {
  if (!rows.length) {
    return <p className="px-5 py-12 text-center text-sm text-subtle">{empty}</p>
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead>
          <tr className="border-b border-line bg-surface-muted text-[11px] tracking-wider text-faint uppercase">
            {columns.map((col) => (
              <th key={col.key} scope="col" className={`px-5 py-3 font-extrabold ${col.className ?? ''}`}>{col.header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={row[rowKey]}
              onClick={onRowClick ? () => onRowClick(row) : undefined}
              className={`border-b border-line last:border-b-0 ${onRowClick ? 'cursor-pointer hover:bg-surface-muted' : ''}`}
            >
              {columns.map((col) => (
                <td key={col.key} className={`px-5 py-3.5 align-middle text-muted ${col.className ?? ''}`}>
                  {col.render ? col.render(row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
