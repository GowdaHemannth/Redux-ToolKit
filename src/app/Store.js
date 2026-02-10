import {configureStore} from '@reduxjs/toolkit';
import todoReducer from "../features/todo/todoslice.js";
//  From here the Data Flow Happens 
export const store=configureStore({
    reducer:todoReducer
})
