import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getUser, updateUser } from "../../api/user";


export default function UserUpdate(){
      const { id } = useParams();  
   const [user,setUser]=useState([]);
    const load=async()=>{
    const data=await getUser(id);
     setUser(data);
    }
    
    const navigate=useNavigate();
    const update=async (e)=>{
      e.preventDefault();
      const name = e.target.name.value;
      const email = e.target.email.value;
      const address = e.target.address.value;
       const phone = e.target.phone.value;
      const user=updateUser(id,{name,email,address,phone});
      //console.log(user);
      navigate('/users');
    }
    useEffect(()=>{
      load();
    },[]);
    return(
        <div className="bg-white">
    <h1>Update User</h1><br />
    <form onSubmit={update} className="max-w-sm mx-auto">
     <div className="mb-5">
      <label htmlFor='name' className="block mb-2.5 text-sm font-medium text-heading">Name</label>
      <input type='text' name="name" defaultValue={user.name}  className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"/>
      </div>
       <div className="mb-5">
       <label htmlFor='email' className="block mb-2.5 text-sm font-medium text-heading">Email</label>
      <input type='text' name="email" defaultValue={user.email} className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"/>
      </div>
      <div className="mb-5">
       <label htmlFor='phone' className="block mb-2.5 text-sm font-medium text-heading">Phone</label>
      <input type='text' name="phone" defaultValue={user.phone} className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"/>
      </div>
      <div className="mb-5">
      <label htmlFor='address' className="block mb-2.5 text-sm font-medium text-heading">Address</label>
      <textarea name='address' defaultValue={user.address} className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"></textarea>
      </div>
      <input type='submit' value='Update'  className=" bg-slate-900 text-white bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none"/>
    </form>
        </div>
    );
}