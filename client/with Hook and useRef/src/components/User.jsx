import { useUsers } from "../hooks/useUsers";
import Form from "./Form";
function User() {
  const {
    users,
    addUser,
    setEditingUser,
    editingUser,
    updateUser,
    deleteUser,
  } = useUsers();

  return (
    <section>
      <Form
        addUser={addUser}
        updateUser={updateUser}
        editingUser={editingUser}
        setEditingUser={setEditingUser}
      />

      <h1>User Data</h1>

      <ul>
        {users.map((userData) => (
          <li key={userData._id}>
            <span>{userData.name}</span> &nbsp;
            <button onClick={()=> setEditingUser(userData)}>Edit</button> &nbsp;
            <button onClick={()=> deleteUser(userData._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default User;
