import { createSlice } from '@reduxjs/toolkit'
import toast from 'react-hot-toast';
const initialState = {
  pastes:
  typeof window !== "undefined"&&
  localStorage.getItem("pastes")
  ?
   JSON.parse(localStorage.getItem("pastes"))
  : []
};

export const pasteSlice = createSlice({
  name: 'pastes',
  initialState,
  reducers: {
    addToPastes: (state,action) => {
     const paste= action.payload;
     state.pastes.push(action.payload);
     localStorage.setItem("pastes",JSON.stringify(state.pastes));
      toast.success("paste created successfully")
    },
    updateToPastes: (state,action) => {
      const paste= action.payload;
      const index=state.pastes.findIndex((item)=>
        item._id===action.payload._id);
      if(index >=0){
        state.pastes[index]=action.payload;
        localStorage.setItem("pastes",JSON.stringify(state.pastes));
        toast.success("paste updated ");

      }
    },
    resetAllPastes: (state, action) => {
      state.pastes = [];
      localStorage.removeItem("pastes");
     toast.success("All pastes reset successfully");
      
    },
    removeFromPastes:(state,action) => {
      const pasteId= action.payload;
      console.log(pasteId);
      const index=state.pastes.findIndex((item)=>item._id===pasteId);
      if(index >=0){
        state.pastes.splice(index,1);
        localStorage.setItem("pastes",JSON.stringify(state.pastes));
        toast.success("paste removed successfully");
      }

    }, 
  },
})

// Action creators are generated for each case reducer function
export const { addToPastes, updateToPastes, resetAllPastes, removeFromPastes} = pasteSlice.actions;

export default pasteSlice.reducer