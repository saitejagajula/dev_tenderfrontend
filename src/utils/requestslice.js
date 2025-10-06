import { createSlice } from "@reduxjs/toolkit";

const requestslice= createSlice({
    name:"request",
    initialState:[],
    reducers:{
        addrequest:(state,action)=>{
            return action.payload

        },
        removerequest:()=>{
            return null
        },
        removeitem:(state,action)=>{
           const  newstate=state.filter((r)=>r._id!=action.payload);
            return newstate;
        }


    }
})
export const{addrequest,removerequest,removeitem}=requestslice.actions;
export default requestslice.reducer