
import React, {useState} from 'react';
import { useSearchParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToPastes, updateToPastes } from '../redux/pasteSlice';
const Home = () => {
  const [title,setTitle]= useState('');
  const [value,setValue]= useState('');
  const[searchParams,setSerchParams]=useSearchParams();
  const pasteId=searchParams.get("pasteId");
  const dispatch=useDispatch();
  console.log("button clicked");
  function createPaste(){
   const paste={
    title:title,
    content:value,
    _id: pasteId || Date.now().toString(36),
    createdAt:new Date().toISOString(),
   }
   if(pasteId){
//upadate paste
     dispatch(updateToPastes(paste));
   }
   else{
     dispatch( addToPastes(paste));
   }
   //after creation or updation 
   setTitle('');
   setValue('');
  setSerchParams({});
  }
  return (
  <div>
      <div className='flex  flex-row gap-7 place-content-between'>
   <input
   className='p-1 rounded-2xl  w-[67%]
    mt-2  pl-5  bg-gray-200'
   type='text'
   placeholder='enter title here'
   value={title}
   onChange={(e)=>setTitle(e.target.value)}
   />
   
   <button 
   onClick={createPaste}
   className='p-2 rounded-2xl   mt-2  bg-blue-500 text-white'>
    {
      pasteId ?"upadte my paste paste"
      : "Create my paste"
    }
   </button>
       
    </div>
    <div className='mt-8'>
      <textarea
      className='rounded-2xl mt-4
       min-w-[100%] p-4 bg-gray-400'
      value={value}
      placeholder='enter content here'
      onChange={(e)=>setValue(e.target.value)}
      rows={30}
      />
    </div>
  </div>
  )
}

export default Home
