import {  useMemo, useState } from "react";
import "./App.css";
import useUsers from "./hooks/useUser";
import UserCard from "./components/UserCard";

function App() {
  const { users, loading, error } = useUsers();
  const [search, setSearch] = useState("");

  const filteredUsers = useMemo(() => {
  return users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );
}, [users, search]);

  if (loading) {
    return <h2>Loading users...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  return (
  <div className="container">
    <h1 className="title"> User Directory</h1>

    <p className="total-users">
      Total Users: {filteredUsers.length}
    </p>

    <input
  type="text"
  className="search"
  placeholder="Search by name..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
    />

    <div className="users-grid">
  {filteredUsers.length > 0 ? (
    filteredUsers.map((user) => (
      <UserCard
        key={user.id}
        user={user}
      />
    ))
  ) : (
    <p className="no-users">
       No users found.
    </p>
  )}
</div>
  </div>
);
}

export default App;