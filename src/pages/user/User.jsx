import { useEffect, useState } from "react";
import { getUsers } from "../../api/user";
import { Link } from "react-router-dom";

export default function User(){
    const [loading,setLoading]=useState(true);
    const[users,setUser]=useState([]);
    const getUser=async ()=>{
     const userdata=await getUsers();
     setUser(userdata);
     setLoading(false);
     //console.log(userdata);
    }
    useEffect(()=>{
       getUser();  
    },[]);
if(loading){
    return <div className="text-center">Loading...</div>
}    
    return(
        <div className="text-center"> 
          <div className="mb-5">User Details | <Link to="/useradd">Add User</Link></div>     
      <div className="overflow-x-auto rounded-xl border border-slate-700 bg-slate-900 p-4">
  <table className="w-full text-left text-sm text-slate-300">
    <thead className="bg-slate-800 text-xs uppercase text-slate-400">
      <tr>
        <th className="px-6 py-4 font-medium">Name</th>
        <th className="px-6 py-4 font-medium">Email</th>
         <th className="px-6 py-4 font-medium">Phone</th>
        <th className="px-6 py-4 font-medium">Address</th>
        <th className="px-6 py-4 font-medium text-right">Actions</th>
      </tr>
    </thead>  
    <tbody className="divide-y divide-slate-700">
 {users.map((user)=>(
      <tr className="hover:bg-slate-800/50 transition-colors" key={user._id}>
        <td className="px-6 py-4 font-medium text-white">{user.name}</td>
        <td className="px-6 py-4">{user.email}</td>
        <td className="px-6 py-4">{user.phone}</td>
        <td className="px-6 py-4">
          <span className="rounded-full bg-green-900/30 px-2 py-1 text-xs font-medium text-green-400 border border-green-500/20">{user.address}</span>
        </td>
        <td className="px-6 py-4 text-right">
          <button className="text-indigo-400 hover:text-indigo-300"><Link to={`../userupdate/${user._id}`}>Edit</Link></button>
        </td>
      </tr>
   ))}
      </tbody>
  </table>
</div>
        </div>
    );
}