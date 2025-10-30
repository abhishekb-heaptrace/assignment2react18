import React from 'react';

export default function UserCardView({users , onEdit  , onDelete}){

    return(
<>
        <div className="card-view">
            {users.map((u) => (
                <div key={u.id} className="card">
                    <h3>{u.name}</h3>
                    <p>{u.email}</p>
                    <div className="btn-row">
                       <button onClick={()=>onEdit(u)}>Edit</button>
                       <button onClick={()=>onDelete(u)}>Delete</button>
                    </div>


                </div>

            ))}
        </div>
</>
    );
}