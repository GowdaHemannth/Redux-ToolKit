import {createSlice,nanoid} from '@reduxjs/toolkit'

// Here intila State Nothing But starting state that we were initializing in the React
const initialState={
    todos:[{id:1,
        text:"Hello world"}]
}
export const todoSlice=createSlice({
    name:"todo",
    initialState,
    reducers:{
        // Here in Reducers we will state and Actions 
        // Here in state nothing but whole states we used to have in react
        addTodo:(state,action)=>{
            const todo={
                id:nanoid(),
                text:action.payload.text
            }
            // Simple of adding the Things
            state.todos.push(todo)

        },
        removeTodo:(state,action)=>{
            state.todos=state.todos.filter((todo)=>todo.id!==action.payload.id)

        },
        updateTodo:(state,action)=>{
            state.todos=state.todos.map((todo)=>todo.id===action.payload.id?{...todo,text:action.payload.text}:todo)
           

        }

    }
})
export const {addTodo,removeTodo}=todoSlice.actions
export default todoSlice.reducer
// Here Export the Reduers to store is Main thing beacsue store is used to Store things Update tehm Manually 
//its update sthe things only if they are from reducers