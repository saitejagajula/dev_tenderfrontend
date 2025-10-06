import { createSlice } from "@reduxjs/toolkit";

const appSlice=createSlice({
    name:"user",
    initialState:null,
    reducers:{
        addUser:(state,action)=>{
            return action.payload;

        },
        removeuser:()=>{
            return null;
        }
    }

})
 export const {addUser,removeuser}=appSlice.actions;
export default appSlice.reducer;    