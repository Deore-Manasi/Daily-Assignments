import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchUsers } from "../slices/UserSlice";

export default function UserList() {
  // Get dispatch function
  const dispatch = useDispatch();

  // Get data from Redux store
  const { users, loading, error } = useSelector((state) => state.users);

  // Fetch users when component mounts
  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>User Management Dashboard</h2>

      {/* Fetch Users Button */}
      <button onClick={() => dispatch(fetchUsers())}>Fetch Users</button>

      {/* Loading State */}
      {loading && <h3>Loading users...</h3>}

      {/* Error State */}
      {error && <h3 style={{ color: "red" }}>{error}</h3>}

      {/* Display Users */}
      {!loading && !error && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "20px",
            marginTop: "20px",
          }}
        >
          {users.map((user) => (
            <div
              key={user.id}
              style={{
                border: "1px solid gray",
                borderRadius: "10px",
                padding: "15px",
                backgroundColor: "#f5f5f5",
              }}
            >
              <h3>{user.name}</h3>
              <p>Username: {user.username}</p>
              <p>Email: {user.email}</p>
              <p>Phone: {user.phone}</p>
              <p>Website: {user.website}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
