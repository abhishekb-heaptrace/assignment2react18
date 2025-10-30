import React from "react";

export default function DeleteUser({ user, onDelete, onCancel }) {
  return (
    <div className="modal">
      <div className="modal-content">
        <h3>Delete Confirmation</h3>
        <p>
          Are you sure you want to delete <b>{user.name}</b>?
        </p>
        <div className="btn-row">
          <button onClick={() => onDelete(user.id)}>Yes, Delete</button>
          <button onClick={onCancel}>Cancel</button>
        </div>
      </div>
    </div>
  );
}
