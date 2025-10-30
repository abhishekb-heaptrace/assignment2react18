import React , {useState,useEffect} from "react";
import {ToastContainer , toast} from "react-toastify";

import UserList from "./components/UserList/UserList";
import AddUser from "./components/AddUser/AddUser";
import EditUser from "./components/EditUser/EditUser";
import DeleteUser from "./components/DeleteUser/DeleteUser";


export default function App(){

  const[users, setUsers]= useState([]);
  const [editingUser, setEditingUser] = useState(null);

  const[deletingUser , setDeletingUser] = useState(null);

  const [viewMode , setViewMode] = useState("table");


useEffect(() =>{

  const saved = JSON.parse(localStorage.getItem("users"));

  if(saved) {
     setUsers(saved);

  }
},[]);


//save to local storage
useEffect(() =>{
  localStorage.setItem("users" , JSON.stringify(users));
},[users]);


const addUser = (user) =>{

  setUsers([...users , user]);
  toast.success("user added successfully");

};

const updateUser = (updated)=>{

  setUsers(users.map((u)=>(
    u.id=== updated.id? updated: u 
  )));


  setEditingUser(null);
  toast.info("user updated");

};


const confirmDeleteUser = (user)=>{
  setDeletingUser(user);
  toast.warn("user deleted");

};


const deleteUser= (id) =>{
  setUsers(users.filter((u)=>u.id !== id));

  setDeletingUser(null);
  toast.error("user deleted");

}




return(
  <div className="container">
<h1>user management app</h1>

<div className="view-switch">
  <button onClick={() => setViewMode("table")}>
    Table view
  </button>

  <button onClick={() => setViewMode("card")}>
    Card view
  </button>
</div>


<AddUser onAdd={addUser}/>

<UserList 
users= {users}
onEdit={setEditingUser}
onDelete= {confirmDeleteUser}
viewMode = {viewMode}
/>



{editingUser && (
  <EditUser user = {editingUser} 
    onUpdate = {updateUser}
    onCancel = {() => setEditingUser(null)}
  />
)}


{deletingUser && (
  <DeleteUser user = {deletingUser}
    onDelete = {deleteUser}
    onCancel = {() => setDeletingUser(null)}
  />
)}

<ToastContainer position = "top-right" />

  </div>
)
}
