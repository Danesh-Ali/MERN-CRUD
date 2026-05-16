import { useEffect, useState } from "react";
import { createUser, updateUsersApi } from "../api/users";

function Form({ setusers, updateUser }) {
  const [formData, setformData] = useState({ name: "" });

useEffect(() => {
  if (updateUser?._id) {
    setformData({
      name: updateUser.name || "",
    });
  }
}, [updateUser]);


  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setformData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (updateUser?._id) {
        const res = await updateUsersApi(updateUser?._id, formData);

        setusers((prev) =>
          prev.map((user) => (user._id === updateUser?._id ? res.data.user : user)),
        );

        setformData({ name: "" });
        
      } else {
        const res = await createUser(formData);
        setusers((prev) => [...prev, res.data.user]); //props
        setformData({ name: "" });
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <h1>Form</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="name">Name: </label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Enter Name"
            value={formData.name}
            onChange={handleInputChange}
            // required
          />{" "}
          &nbsp;
          <button type="submit">Submit</button>
        </div>
      </form>
    </div>
  );
}

export default Form;
