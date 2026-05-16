import { useEffect, useState } from "react";
import { getUsers, deleteUsers } from "../api/users";
import Form from "./Form";

function Users() {
  const [users, setusers] = useState([]);
  const [updateUser, setUpdateUser] = useState({});
  /* 
    useEffect(() => {
    getUsers()
      .then((res) => setusers(res.data.users))
      .catch((err) => console.log(err));
  });
  
  */

  useEffect(() => {
    const getUsersusers = async () => {
      const res = await getUsers();
      setusers(res.data.users);
    };

    getUsersusers();
  }, []);



  const handleDeleteUser = async (id) => {
    try {
      await deleteUsers(id);
      setusers((prev) => prev.filter((curr) => curr._id !== id));

      console.log("deleted user");
    } catch (error) {
      console.log(error);
    }
  };

  const handleUpdateUser = (user) => setUpdateUser(user);

  return (
    <section>
      <section>
        <Form
          setusers={setusers}
          updateUser={updateUser}
          setUpdateUser={setUpdateUser}
        />
      </section>

      <ul>
        {users.map((user) => (
          <li key={user._id}>
            <span>{user.name}</span>
            <button onClick={() => handleUpdateUser(user)}>Edit</button>
            <button onClick={() => handleDeleteUser(user._id)}>Delete</button>
         
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Users;
