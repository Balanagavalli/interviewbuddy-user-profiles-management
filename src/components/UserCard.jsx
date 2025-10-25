import React from 'react';

const UserCard = ({ user }) => (
  <div className="border p-4 rounded shadow bg-white">
    <h2 className="font-bold">{user.name}</h2>
    <p>Email: {user.email}</p>
    <p>Role: {user.role}</p>
  </div>
);

export default UserCard;
