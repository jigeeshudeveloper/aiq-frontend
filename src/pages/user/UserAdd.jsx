import { useNavigate } from "react-router-dom";
import { createUser } from "../../api/user";

export default function UserAdd(){
    const navigate=useNavigate();
    const create=async (e)=>{
      e.preventDefault();
      const name = e.target.name.value;
      const email = e.target.email.value;
      const phone = e.target.phone.value;
      const address = e.target.address.value;
      const user=createUser({name,email,address,phone});
      console.log(user);
      navigate('/users');
    }
    return(
        <div className="bg-white">
    <h1>Add new User</h1><br />
    <form onSubmit={create} className="max-w-sm mx-auto">
     <div className="mb-5">
      <label htmlFor='name' className="block mb-2.5 text-sm font-medium text-heading">Name</label>
      <input type='text' name="name"  className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"/>
      </div>
       <div className="mb-5">
       <label htmlFor='email' className="block mb-2.5 text-sm font-medium text-heading">Email</label>
      <input type='text' name="email" className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"/>
      </div>
       <div className="mb-5">
       <label htmlFor='phone' className="block mb-2.5 text-sm font-medium text-heading">Phone</label>
      <input type='text' name="phone" className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"/>
      </div>
      <div className="mb-5">
      <label htmlFor='address' className="block mb-2.5 text-sm font-medium text-heading">Address</label>
      <textarea name='address' className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"></textarea>
      </div>
      <input type='submit' value='Create'  className=" bg-slate-900 text-white bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none"/>
    </form>
        </div>
    );
}