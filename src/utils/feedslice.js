import { createSlice } from "@reduxjs/toolkit";

const Feedslice=createSlice({
    name:"feeds",
    initialState:null,
    reducers:{
          addSlice:(state,action)=>{
            return action.payload;

        },
        removeslice:()=>{
            return null;
        },
        removefeed:(state,action)=>{
            const newarray=state.filter((r)=>r._id!=action.payload)
            return newarray
        }

    }

})
export const  {addSlice,removeslice,removefeed}=Feedslice.actions;
export default Feedslice.reducer;    
