import { createSlice } from "@reduxjs/toolkit";

// initial state
const initialState: any = {
  token: "",
  isUserLoggedIn: false,
  userData: null,
  selectedSideMenu: "allFiles",
  openAddFolderDialog: false,
  openDeleteCategDialog: false,
  openDeleteMultiCategDialog: false,
  openDeleteMultiFileDialog: false,
  openAddFileDialog: false,
  openAddSowDialog: false,
  openDeleteSowDialog: false,
  openAddCategDialog: false,
  searchedText: "",
  userCurrentQuery: [],
  editedFileData: [],
  editDialogOpen: false,
};

// ==============================|| SLICE - MENU ||============================== //

const common = createSlice({
  name: "common",
  initialState,
  reducers: {
    saveToken(state: any, action: any) {
      state.token = "Bearer " + action.payload.token;
    },
    saveIsUserLoggedIn(state: any, action: any) {
      state.isUserLoggedIn = action.payload.isUserLoggedIn;
    },
    saveUserData(state: any, action: any) {
      state.userData = action.payload.userData;
    },
    logout(state: any, action: any) {
      return initialState;
    },
    saveSelectedSideMenu(state: any, action: any) {
      state.selectedSideMenu = action.payload.selectedSideMenu;
    },
    saveOpenAddFolderDialog(state: any, action: any) {
      state.openAddFolderDialog = action.payload.openAddFolderDialog;
    },
    saveOpenAddFileDialog(state: any, action: any) {
      state.openAddFileDialog = action.payload.openAddFileDialog;
    },
    saveOpenDeleteMultiFileDialog(state: any, action: any) {
      state.openDeleteMultiFileDialog =
        action.payload.openDeleteMultiFileDialog;
    },
    saveOpenAddSowDialog(state: any, action: any) {
      state.openAddSowDialog = action.payload.openAddSowDialog;
    },
    saveOpenDeleteSowDialog(state: any, action: any) {
      state.openDeleteSowDialog = action.payload.openDeleteSowDialog;
    },
    saveOpenAddCategDialog(state: any, action: any) {
      state.openAddCategDialog = action.payload.openAddCategDialog;
    },
    saveOpenDeleteCategDialog(state: any, action: any) {
      state.openDeleteCategDialog = action.payload.openDeleteCategDialog;
    },
    saveOpenDeleteMultiCategDialog(state: any, action: any) {
      state.openDeleteMultiCategDialog =
        action.payload.openDeleteMultiCategDialog;
    },
    saveOpenDeleteFileDialog(state: any, action: any) {
      console.log(state, action.payload);
      state.openDeleteFileDialog = action.payload.openDeleteFileDialog;
    },
    saveUserCurrentQuery(state: any, action: any) {
      state.userCurrentQuery = action.payload.userCurrentQuery;
    },
    saveSearchFieldFilter(state: any, action: any) {
      state.searchedText = action.payload.searchedText;
    },
    saveEditedFileData(state, action) {
      state.editedFileData = action.payload.editedFileData;
    },
  },
});

export default common.reducer;

export const {
  saveToken,
  saveIsUserLoggedIn,
  saveUserData,
  saveOpenAddFolderDialog,
  logout,
  saveSelectedSideMenu,
  saveOpenAddFileDialog,
  saveOpenAddSowDialog,
  saveOpenDeleteSowDialog,
  saveOpenAddCategDialog,
  saveOpenDeleteCategDialog,
  saveOpenDeleteMultiCategDialog,
  saveUserCurrentQuery,
  saveOpenDeleteFileDialog,
  saveOpenDeleteMultiFileDialog,
  saveSearchFieldFilter,
  saveEditedFileData,
}: any = common.actions;
