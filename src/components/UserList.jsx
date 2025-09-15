import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchUsers } from '../redux/actions';

const UserList = () => {
  const dispatch = useDispatch();
  const { loading, users, error } = useSelector((state) => state);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-6 text-center">User List</h1>

      {loading && <p className="text-blue-500">Loading users...</p>}
      {error && <p className="text-red-500">Error: {error}</p>}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {users.map((user) => (
          <div key={user.id} className="bg-white rounded shadow p-4">
            <img
              src={user.image}
              alt={user.firstName}
              className="w-20 h-20 rounded-full mx-auto mb-4"
            />
            <h2 className="text-lg font-semibold text-center">
              {user.firstName} {user.lastName}
            </h2>
            <p className="text-sm text-gray-600 text-center">{user.email}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserList;
