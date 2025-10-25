import React, { useState } from 'react';
import UserCard from '../components/UserCard';
import UserForm from '../components/UserForm';
import Loader from '../components/Loader';

const UserList = () => {
  const [users, setUsers] = useState([]);       // stores all added users
  const [loading, setLoading] = useState(false); // shows loader while adding user

  // Function to add a new user
  const addUser = (user) => {
    setLoading(true);

    // Simulate a network/API delay
    setTimeout(() => {
      setUsers([...users, user]);
      setLoading(false);
    }, 500);
  };

  return (
    <div className="p-4 space-y-4">
      {/* Form to add new user */}
      <UserForm onSubmit={addUser} />

      {/* Loader while adding */}
      {loading && <Loader />}

      {/* Grid of user cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {users.map((user, idx) => (
          <UserCard key={idx} user={user} />
        ))}
      </div>
    </div>
  );
};

export default UserList;
