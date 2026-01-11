import { configureStore } from "@reduxjs/toolkit";
import bankSlice from "./Reducer";

export default configureStore({
    reducer: {
        banks: bankSlice
    }
})