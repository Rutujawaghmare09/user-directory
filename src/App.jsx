import { useEffect, useState } from "react";
import { fetchUsers, addUser } from "./services/api";
import UserList from "./components/UserList";
import SearchBar from "./components/SearchBar";
import AddUserForm from "./components/AddUserForm";

function App() {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const data = await fetchUsers();
      setUsers(data);
    } catch (error) {
      alert("Failed to fetch users");
    }
  };

  const handleAddUser = async (newUser) => {
    try {
      const createdUser = await addUser(newUser);
      setUsers([...users, createdUser]);
    } catch (error) {
      alert("Failed to add user");
    }
  };

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container">
      <h1>User Directory</h1>

      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      <AddUserForm onAddUser={handleAddUser} />

      <UserList users={filteredUsers} />
    </div>
  );
}

export default App;