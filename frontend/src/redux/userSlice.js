import { createSlice } from "@reduxjs/toolkit";



const userSlice = createSlice({
    name: "User",
    initialState: {
        userData: null,
    },
    reducers: {
        setUserData: (state, action) => {
            state.userData = action.payload;
        },
        deleteUserData: (state) => {
            state.userData = null;
        }
    },
});

export const { setUserData , deleteUserData } = userSlice.actions;
export default userSlice.reducer;