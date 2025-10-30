import React from 'react';

export default function TableListView({users , onEdit , onDelete}){

return (
    <table className="user-table">
        <thead>
            <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Actions</th>

            </tr>
        </thead>

        <tbody>
            {users.map((user)=>(
                <tr key={user.id}>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>
                        <button onClick={()=> onEdit(user)}>Edit</button>
                        <button onClick={()=> onDelete(user)}>Delete</button>
                   
                    </td>
                </tr>
 

            ))}
        </tbody>


    </table>
);

}