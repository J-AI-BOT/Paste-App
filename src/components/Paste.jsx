import React from 'react'
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeFromPastes } from '../redux/pasteSlice';
import toast from 'react-hot-toast';
const Paste = () => {
  const pastes = useSelector((state) =>
    state.pastes?.pastes) || [];
  const [searchTerm, setSearchTerm] = useState('');
  const dispatch = useDispatch();
  const filteredData = pastes.filter(
    (paste) => paste.title.toLowerCase()
      .includes(searchTerm.toLowerCase())

  );
  
  console.log("pastes", pastes);
  console.log("filteredData", filteredData);
  function handleClick(pasteId){
    dispatch(removeFromPastes(pasteId));
  }
  return (
    <div>
      <input
        className='p-2 rounded-2xl min-w-[600px] mt-5 bg-gray-200 '
        type='search'
        placeholder='search here'
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <div className='flex flex-col  gap-5 mt-5'>
        {
          filteredData.length > 0 &&
          filteredData.map((paste) => {

            return (
              <div key={paste?._id}
                className='border bg-green-100 p-4 rounded-lg shadow-md' >
                <div>
                  {paste.title}
                </div>
                <div>
                  {paste.content}

                </div>
                <div className='flex flex-row gap-4
                 place-content-evenly'>
                  <button className='bg-gray-400'>
                  edit
                  </button>
                  <button className='bg-gray-400'>
                   view
                  </button>
                  <button className='bg-gray-400'
                  
                        
            onClick={() => handleClick(paste?._id)}
                  >
                    Delete
                  </button>
                  <button className='bg-gray-400'
                  onClick={()=>{
                     navigator.clipboard.writeText
                     (paste?.content)
                     toast.success("copied to clipbord")
                  }}
                  >
                    copy
                  </button>
                  <button className='bg-gray-400'>
                    share
                  </button>
                </div>
                <div>
                  {paste.createdAt}
                </div>
              </div>

            );
          }
          )
        }

      </div>
    </div>
  )
}

export default Paste
