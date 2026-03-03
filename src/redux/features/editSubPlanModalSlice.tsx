import { createSlice } from "@reduxjs/toolkit";

const editSubPlanModalSlice = createSlice({
  name: "editSubPlanModal",
  initialState: {
    isModalOpen: false,
    props: null, // 'subsPlan' or 'user'
  },
  reducers: {
    toggleEditSubPlanModalOpen: (state, action) => {
      state.isModalOpen = true;
      state.props = action.payload; // Set modal type
    },
    toggleEditSubPlanModalClose: (state) => {
      state.isModalOpen = false;
      state.props = null;
    },
  },
});

export const { toggleEditSubPlanModalOpen, toggleEditSubPlanModalClose } =
  editSubPlanModalSlice.actions;
export default editSubPlanModalSlice.reducer;
