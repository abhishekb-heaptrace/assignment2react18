import React from 'react';
import TableListView from './TableListView';
import UserCardView from './UserCardView';

export default function UserList({ users, onEdit, onDelete, viewMode }) {
  if (users.length === 0) {
    return <p>No user found</p>;
  }

  return viewMode === 'table' ? (
    <TableListView users={users} onEdit={onEdit} onDelete={onDelete} />
  ) : (
    <UserCardView users={users} onEdit={onEdit} onDelete={onDelete} />
  );
}
