import { configureStore } from "@reduxjs/toolkit";
import appSlice from "./appslice"
import Feedslic from "./feedslice"
import connectionslice from "./connectionslice"
import requestslice from "./requestslice"

const appStore=configureStore({
    reducer:{
        user:appSlice,
        feeds:Feedslic,
        connections:connectionslice,
        request:requestslice
    }
})
export default appStore;