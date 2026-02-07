import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import React, { useState } from "react";
import { getCopy } from "../../helpers/helper";
import { useDispatch } from "react-redux";
import { saveOpenAddFolderDialog } from "../../redux/common";

const AddFolderDialog = ({
  open,
  onSave = (value: any) => {},
  onCancel = () => {},
}: any) => {
  const dispatch = useDispatch();
  const [folderDetail, setFolderDetail] = useState<any>({
    name: "",
    description: "",
  });
  const onTextChange = (key: any, value: any) => {
    let copy = getCopy(folderDetail);
    copy[key] = value;
    setFolderDetail(copy);
  };
  return (
    <Dialog
      open={open}
      onClose={() =>
        dispatch(saveOpenAddFolderDialog({ openAddFolderDialog: false }))
      }
    >
      <DialogTitle>
        <Typography variant={"h5"}>Add Folder</Typography>
      </DialogTitle>
      <DialogContent>
        <Stack spacing={2}>
          <TextField
            variant={"outlined"}
            placeholder={"Folder Name"}
            title={"Folder Name"}
            style={{ width: "18rem" }}
            value={folderDetail.name}
            onChange={(event: any) => onTextChange("name", event.target.value)}
            size="small"
          />
          <TextField
            value={folderDetail.description}
            variant={"outlined"}
            placeholder={"Folder Description"}
            title={"Folder Description"}
            size="small"
            style={{ width: "18rem" }}
            onChange={(event: any) =>
              onTextChange("description", event.target.value)
            }
          />
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={() => onCancel()} variant={"outlined"}>
          Cancel
        </Button>
        <Button
          variant={"contained"}
          disabled={folderDetail.name == ""}
          onClick={() => {
            onSave(folderDetail);
          }}
        >
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AddFolderDialog;
