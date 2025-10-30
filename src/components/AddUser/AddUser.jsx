import React , {useState} from "react";

export default function AddUser ({onAdd}){

    const[name , setName] = useState("");
    const[email , setEmail] = useState("");

    const handlesubmit = (e) =>{
        e.preventDefault();

        if(!name || !email){
            alert("please fill in all fields");
            return;
        }
        
        const newUser = {
            id:Date.now(),
            name, 
            email
        };
        
        onAdd(newUser);
        setName("");
        setEmail("");
    };

      return (
        <form onSubmit={handlesubmit}>
            <input value={name} onChange={(e)=>setName(e.target.value)}  placeholder="Name" />
            
            <input value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="Email" />
       
          <button type="submit">AddUser</button>
        </form>
      );
}