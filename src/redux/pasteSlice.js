import { createSlice } from '@reduxjs/toolkit'
import toast from 'react-hot-toast';

const initialState = {
  pastes: localStorage.getItem("pastes") 
    ? JSON.parse(localStorage.getItem("pastes")) 
    : []
}

export const pasteSlice = createSlice({
  name: 'paste',
  initialState,
  reducers: {
    // CREATE
    addToPastes: (state, action) => {
      const { title, content } = action.payload;

      // check if paste with same title already exists
      const exists = state.pastes.find(p => p.title === title);
      if (exists) {
        toast.error("Paste with this title already exists ❌");
        return;
      }

      const paste = { _id: Date.now().toString(), title, content, createdAt: new Date().toISOString() };
      state.pastes.push(paste);

      localStorage.setItem("pastes", JSON.stringify(state.pastes));
      toast.success("Paste Created Successfully ✅");
    },

    // UPDATE
    updateToPastes: (state, action) => {
      const { _id, title, content } = action.payload;

      const index = state.pastes.findIndex(p => p._id === _id);
      if (index !== -1) {
        state.pastes[index] = { ...state.pastes[index], title, content };

        localStorage.setItem("pastes", JSON.stringify(state.pastes));
        toast.success("Paste Updated Successfully ✍️");
      } else {
        toast.error("Paste not found ❌");
      }
    },

    // RESET ALL
    resetAllPastes: (state) => {
      state.pastes = [];
      localStorage.setItem("pastes", JSON.stringify([]));
      toast.success("All Pastes Reset 🔄");
    },

    // DELETE
    removeFromPastes: (state, action) => {
      const pasteId = action.payload;
      state.pastes = state.pastes.filter((paste) => paste._id !== pasteId);
      localStorage.setItem("pastes", JSON.stringify(state.pastes)); 
      toast.success("Paste Deleted Successfully 🗑️");
    },
  },
})

export const { addToPastes, updateToPastes, resetAllPastes, removeFromPastes } = pasteSlice.actions
export default pasteSlice.reducer
