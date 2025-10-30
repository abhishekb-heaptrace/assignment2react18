import React , {useState} from 'react';

export default function EditUser({user , onUpdate , onCancel}){

    const [name , setName]= useState(user.name);
    const [email, setEmail] = useState(user.email);

    const handlesubmit = (e) =>
{
     e.preventDefault();
     onUpdate({...user , name , email});

};


return (
    <div className="modal"> 
    <div className= "modal-content">
        <h3>edit user</h3>

       <form onSubmit={handlesubmit}>
        <input value={name} onChange={(e)=>setName(e.target.value)} />
        <input value={email} onChange={(e)=>setEmail(e.target.value)}/> 
    <div className= "btn-row">

        <button type="submit">Update</button>
        <button type="button" onClick={onCancel}>cancel</button>
    </div>
    
    
    </form>
    </div>
     </div>


)
}