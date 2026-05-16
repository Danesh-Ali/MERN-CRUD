import { useRef } from "react";

function Form({ addUser, updateUser, editingUser, setEditingUser }) {
  const nameRef = useRef();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const name = nameRef.current.value;
    if (editingUser) {
      await updateUser(editingUser._id, {name});
      setEditingUser(null);
    } else {
      await addUser({name});
    }

    nameRef.current.value = ""
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <h2>Form for create new user</h2>
        <input
          type="text"
          name={name}
          placeholder="ENter Name"
          defaultValue={editingUser ? editingUser.name : ""}
          required
          ref={nameRef}
        />
        <button>{editingUser ? "Update" : "Create"}</button>
      </form>
    </div>
  );
}

export default Form;
