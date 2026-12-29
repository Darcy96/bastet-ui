import React from 'react';
import styles from './Table.module.css';

export interface TableColumn<Row> {
  /** Unique column id; also the row property shown when there is no `render` */
  key: string;
  header: React.ReactNode;
  /** Custom cell content */
  render?: (row: Row) => React.ReactNode;
  align?: 'left' | 'center' | 'right';
}

export interface TableProps<Row> extends Omit<React.TableHTMLAttributes<HTMLTableElement>, 'children'> {
  columns: TableColumn<Row>[];
  rows: Row[];
  /** Stable unique key of a row */
  rowKey: (row: Row) => React.Key;
  /** Title of the table, read by screen readers */
  caption: string;
  /** Hides the caption visually, keeping it for screen readers */
  hideCaption?: boolean;
  /** Shown when there are no rows */
  emptyMessage?: React.ReactNode;
}

/** A data table that scrolls sideways on narrow screens instead of widening the page. */
export function Table<Row>({
  columns,
  rows,
  rowKey,
  caption,
  hideCaption = false,
  emptyMessage = 'No data',
  className,
  ...rest
}: TableProps<Row>) {
  return (
    // Focusable so keyboard users can scroll it
    <div className={styles.wrapper} role="region" aria-label={caption} tabIndex={0}>
      <table className={[styles.table, className].filter(Boolean).join(' ')} {...rest}>
        <caption className={hideCaption ? styles.hidden : styles.caption}>{caption}</caption>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.key} scope="col" style={{ textAlign: column.align }}>{column.header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 && (
            <tr>
              <td colSpan={columns.length} className={styles.empty}>{emptyMessage}</td>
            </tr>
          )}
          {rows.map((row) => (
            <tr key={rowKey(row)}>
              {columns.map((column) => (
                <td key={column.key} style={{ textAlign: column.align }}>
                  {column.render ? column.render(row) : ((row as Record<string, unknown>)[column.key] as React.ReactNode)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
