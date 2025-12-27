
export async function getUsers() {
     const res=await fetch('http://localhost:3005/users');
     const data=await res.json();
     return data;
    
}
export async function createUser(params) {
     const res=await fetch('http://localhost:3005/users',
  {
    method:"POST",
    body:JSON.stringify(params),
   headers: {
      'Content-Type': 'application/json',
    },
  });
  const data=await res.json();
  return data;
}

export async function getUser(id) {
  const res=await fetch(`http://localhost:3005/users/${id}`);
  const data=await res.json();
  return data;   
}

export async function updateUser(id, params) {
  const res = await fetch(`http://localhost:3005/users/${id}`, {
    method: 'PATCH', // or PATCH depending on your API
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(params),
  });
  const data=await res.json();
  return data;
}


// export async function createBlog(params) {
//      const res=await fetch('http://localhost:3000/blogs',
//   {
//     method:"POST",
//     body:JSON.stringify(params),
//    headers: {
//       'Content-Type': 'application/json',
//     },
//   });
//   const data=await res.json();
//   return data;
// }

// export async function updateBlog(id, params) {
//   const res = await fetch(`http://localhost:3000/blogs/${id}`, {
//     method: 'PUT', // or PATCH depending on your API
//     headers: {
//       'Content-Type': 'application/json',
//     },
//     body: JSON.stringify(params),
//   });
//   const data=await res.json();
//   return data;
// }

// export async function deleteBlog(id){
//   const res=await fetch(`http://localhost:3000/blogs/${id}`,{ method: 'DELETE'});
//   const data=await res.json();
//   return data;
// }