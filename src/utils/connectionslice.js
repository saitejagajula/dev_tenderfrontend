import { createSlice } from "@reduxjs/toolkit";

const connectionslice=createSlice({
    name:"connectionslice",
    initialState:null,
    reducers:{
        addconnection:(state,action)=>{
            return action.payload
        },
        removeconnection:()=>{
           return null
        }
    }
})
export const {addconnection,removeconnection}=connectionslice.actions
export  default connectionslice.reducer