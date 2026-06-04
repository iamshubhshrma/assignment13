import React from 'react';
import type { Order, StatusFilter } from './App';

interface Props {
  orders: Order[];
  selectedStatus: StatusFilter;
}

const statusLabel: Record<string, string> = {
  received: 'Received',
  in_cleaning: 'In Cleaning',
  ready: 'Ready for Pickup',
  delivered: 'Delivered',
};

export const OrdersList: React.FC<Props> = ({ orders, selectedStatus }) => {
  if (orders.length === 0) {
    return <p>No active orders.</p>;
  }

  // For each order keep only the garments matching the selected status
  // ('all' keeps everything), then drop orders that have no garments left.
  const filtered = orders
    .map((order) => ({
      order,
      garments:
        selectedStatus === 'all'
          ? order.garments
          : order.garments.filter((g) => g.status === selectedStatus),
    }))
    .filter((entry) => entry.garments.length > 0);

  if (filtered.length === 0) {
    return (
      <p>
        No garments with status “{statusLabel[selectedStatus] ?? selectedStatus}
        ”.
      </p>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {filtered.map(({ order, garments }) => (
        <div
          key={order.id}
          style={{
            border: '1px solid #ccc',
            borderRadius: 4,
            padding: '0.75rem',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <strong>{order.id}</strong>
            <span>{order.customerName}</span>
          </div>
          <small>Created: {new Date(order.createdAt).toLocaleString()}</small>
          <ul>
            {garments.map((g) => (
              <li key={g.id}>
                {g.description} - <em>{statusLabel[g.status] ?? g.status}</em>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};
