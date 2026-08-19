import "./Admin.css";


import useApi from "../../hooks/useApi";

const Admin = () => {
  const { post } = useApi("https://6a85d6079c451dc67a64308f.mockapi.io/");

  const newTodo = {
    title: "",
  };

  const handleSubmit = () => {
    post("todo", newTodo);
  };

  return <div>Admin</div>;
};

export default Admin;
