import React, { useEffect, useState } from "react";
import {
  getApi,
  postApi,
  putApi,
  refreshToken,
} from "../../../../api/apiRouter";
import { useDispatch, useSelector } from "react-redux";
import { getkeyValPair, isEmptyObject } from "../../../../helpers/helper";
import Backdrop from "@mui/material/Backdrop";
import CircularProgress from "@mui/material/CircularProgress";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
  styled,
  Snackbar,
  Alert,
  Box,
} from "@mui/material";
import TableView from "../../../../components/tableView";
import {
  saveOpenAddFileDialog,
  saveSearchFieldFilter,
} from "../../../../redux/common";
import { useNavigate } from "react-router";
import { fileNamePatternRegex } from "../../../../utils/regex";

const VisuallyHiddenInput = styled("input")({
  clip: "rect(0 0 0 0)",
  clipPath: "inset(50%)",
  height: 1,
  overflow: "hidden",
  position: "absolute",
  bottom: 0,
  left: 0,
  whiteSpace: "nowrap",
  width: 1,
});
const AllFiles = () => {
  const token = useSelector((state: any) => state.common.token);
  const [files, setFiles] = useState<Array<any>>([]);
  const [filteredFiles, setFilteredFiles] = useState<Array<any>>([]);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [disable, setDisable] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [editingFile, setEditingFile] = useState<any>();
  const [keyValCategories, setKeyValCategories] = useState<any>();
  const [keyValFileType, setKeyValFileType] = useState<any>();
  const [addFileDetail, setAddFileDetails] = useState<any>({
    name: "",
    categoryId: "",
    fileTypeId: "",
    documentFile: null,
  });
  const [fileNameError, setFileNameError] = useState<any>("");
  const [categoryIdError, setCategoryIdError] = useState<any>("");
  const [documentTypeError, setDocumentTypeError] = useState<any>("");

  const [categories, setCategories] = useState<any>([]);
  const [fileType, setFileType] = useState<any>([]);

  const openFileSelect = useSelector(
    (state: any) => state.common.openAddFileDialog
  );
  const searchedText = useSelector((state: any) => state.common.searchedText);
  const [addFileError, setAddFileError] = useState("");

  const columns = [
    {
      id: "0",
      name: "Name",
      field: "name",
    },
    {
      id: "02",
      name: "Last Updated",
      field: "updated_at",
    },
    {
      id: "03",
      name: "Type",
      field: "document_file",
    },
    {
      id: "04",
      name: "Document Type",
      field: "file_type",
    },
    {
      id: "05",
      name: "Category",
      field: "category_id",
    },
  ];
  useEffect(() => {
    dispatch(saveOpenAddFileDialog({ openAddFileDialog: false }));
    dispatch(saveSearchFieldFilter({ searchedText: "" }));
    if (!isEmptyObject(token)) {
      getAllFiles();
      getCategories();
      getFileType();
    } else {
    }
  }, []);
  useEffect(() => {
    const filteredFile = files?.filter((val) =>
      val?.name?.toLowerCase()?.includes(searchedText.trim()?.toLowerCase())
    );
    setFilteredFiles(filteredFile);
  }, [searchedText]);

  const getAllFiles = () => {
    getApi("admins/files", true, token, {})
      .then((response: any) => {
        if (response.status_code === 200) {
          setFiles(response.data.files);
          setFilteredFiles(response.data.files);
          setDisable(false);
        }
      })
      .catch((err: any) => {
        if (err.response.status == 401) {
          refreshToken(dispatch, navigate);
        }
      });
  };

  const getCategories = () => {
    getApi("admins/categories", true, token, {})
      .then((res: any) => {
        if (res.status_code == 200) {
          setCategories(res.data);

          setKeyValCategories(getkeyValPair(res.data));
        }
      })
      .catch((error: any) => {
        console.log(error);
      });
  };

  const getFileType = () => {
    getApi("admins/fileTypes", true, token, {})
      .then((res: any) => {
        if (res.status_code == 200) {
          setFileType(res.data);
          setKeyValFileType(getkeyValPair(res.data));
        }
      })
      .catch((error: any) => {
        console.log(error);
      });
  };
  const validateAddFileField = () => {
    let error = false;
    let errorString = "Invalid Field";
    const validateName = fileNamePatternRegex.test(addFileDetail?.name);
    if (addFileDetail.name === "" || !validateName) {
      setFileNameError(errorString);
      error = true;
    }
    if (addFileDetail.categoryId === "") {
      setCategoryIdError(errorString);
      error = true;
    }
    if (addFileDetail.fileTypeId === "") {
      setDocumentTypeError(errorString);
      error = true;
    }
    return error;
  };
  const onAddFileSave = () => {
    if (validateAddFileField()) {
      return;
    }
    setLoading(true); // Set loading to true when request starts
    setDisable(true);
    postApi(
      "admins/files/validateName",
      true,
      token,
      {},
      { name: addFileDetail.name }
    )
      .then((res: any) => {
        if (res.status_code === 200) {
          setFileNameError("");
          setDocumentTypeError("");
          setCategoryIdError("");
          addFileApi();
        } else {
          const errorMessage = res.message
            ? res.message[0]
            : "An error occurred";
          setFileNameError(errorMessage);
          setLoading(false);
          setAddFileError(errorMessage); // Set addFileError for Snackbar
        }
      })
      .catch((err) => {
        setLoading(false);
        console.log(err?.response);
        setFileNameError(err?.response?.data?.message || "An error occurred");
        console.log(fileNameError, "::::::fileError");
        setAddFileError(err?.response?.data?.message || "An error occurred"); // Set addFileError for Snackbar
        setDisable(false);
      });
  };

  const onCloseAddFile = () => {
    dispatch(saveOpenAddFileDialog({ openAddFileDialog: false }));
    setAddFileDetails({
      name: "",
      categoryId: "",
      fileTypeId: "",
      documentFile: null,
    });
    setFileNameError("");
    setDocumentTypeError("");
    setCategoryIdError("");
  };

  const addFileApi = () => {
    let body = new FormData();
    body.append("name", addFileDetail.name);
    body.append("categoryId", addFileDetail.categoryId);
    body.append("fileTypeId", addFileDetail.fileTypeId);
    body.append("documentFile", addFileDetail.documentFile);
    const MAX_FILE_SIZE_BYTES = 50 * 1024 * 1024; // 50MB in bytes
    // if (addFileDetail.documentFile.size > MAX_FILE_SIZE_BYTES) {
    //   setAddFileError("File size exceeds the maximum limit of 50MB.");
    //   setLoading(false);
    //   setDisable(false);
    //   return;
    // }
    postApi(
      "admins/files",
      true,
      token,
      { "Content-Type": "multipart/form-data" },
      body
    )
      .then((response: any) => {
        if (response.status_code === 200) {
          onCloseAddFile();
          setLoading(false);
          getAllFiles();
          setAddFileError("");
        }
      })
      .catch((err: any) => {
        console.log(err);
        setAddFileError(err["response"]["data"]["message"]);
      });
  };
  const editFileApi = () => {
    let body = { file_name: editingFile?.name };
    putApi(
      "admins/files/" + editingFile?.id + "/update_name",
      true,
      token,
      { "Content-Type": "application/json" },
      JSON.stringify(body)
    )
      .then((response: any) => {
        if (response.status_code === 200) {
          setEditDialogOpen(false);
          setLoading(false);
          getAllFiles();
        }
      })
      .catch((err: any) => {
        console.log(err);
      });
  };
  const handleCloseSnackbar = (
    event?: React.SyntheticEvent | Event,
    reason?: string
  ) => {
    if (reason === "clickaway") {
      return;
    }
    setAddFileError("");
    setFileNameError("");
    setDocumentTypeError("");
    setCategoryIdError("");
  };

  const handleAlertClose = () => {
    setAddFileError("");
    setFileNameError("");
    setDocumentTypeError("");
    setCategoryIdError("");
    onCloseAddFile();
    return;
  };

  const handleEdit = (rowData: any) => {
    setEditingFile(rowData);
    setEditDialogOpen(true);
  };

  const onSaveEdit = () => {
    editFileApi();
    // Close the edit dialog
    setEditDialogOpen(false);
    // Clear the editing file state
    setEditingFile({ name: "" });
    console.log("Saving edited file:", editingFile);
  };

  return (
    <Grid
      container
      spacing={2}
      style={{
        marginTop: "4rem",
        maxHeight: "100%",
        overflowY: "auto",
      }}
    >
      <Grid item xs={12} lg={12} md={12} sm={12}>
        <Typography
          variant={"h4"}
          color={"#FFFFFF"}
          style={{
            marginBottom: "0.5rem",
            fontFamily: "Montserrat",
            fontWeight: "600",
          }}
        >
          Files
        </Typography>
        {keyValCategories && keyValFileType ? (
          <TableView
            data={filteredFiles}
            columns={columns}
            getAllFiles={getAllFiles}
            fileType={fileType}
            categories={categories}
            handleEdit={handleEdit}
            keyValCategories={keyValCategories}
            keyValFileType={keyValFileType}
            isShowEditIcon={true}
          />
        ) : (
          <Box
            sx={{
              height: "71vh",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <CircularProgress color="inherit" style={{ color: "#fff" }} />
          </Box>
        )}
      </Grid>
      <Dialog
        open={openFileSelect}
        onClose={() => {
          onCloseAddFile();
          setFileNameError("");
          setDocumentTypeError("");
          setCategoryIdError("");
        }}
      >
        <DialogTitle>
          <Typography variant={"h5"}>Add File</Typography>
        </DialogTitle>
        <DialogContent>
          <Stack spacing={3}>
            <FormControl>
              <TextField
                sx={{ width: "18rem" }}
                placeholder={"File Name"}
                variant={"outlined"}
                size={"small"}
                onChange={(event: any) => {
                  if (fileNameError) {
                    setFileNameError("");
                  }
                  setAddFileDetails((prev: any) => {
                    return {
                      ...prev,
                      name: event.target.value,
                    };
                  });
                }}
              />
              {fileNameError !== "" ? (
                <Typography
                  fontSize={10}
                  color={"red"}
                  sx={{ marginTop: "5px" }}
                >
                  {fileNameError}
                </Typography>
              ) : null}
            </FormControl>
            <FormControl fullWidth size={"small"}>
              <InputLabel id="tech-label">Category</InputLabel>
              <Select
                labelId="tech-label"
                size="small"
                title="Category"
                placeholder={"Category"}
                label="Category"
                style={{ width: "18rem" }}
                onChange={(event: any) => {
                  if (categoryIdError) {
                    setCategoryIdError("");
                  }
                  setAddFileDetails((prev: any) => {
                    return {
                      ...prev,
                      categoryId: event.target.value,
                    };
                  });
                }}
              >
                {categories &&
                  categories.map((category: any) => (
                    <MenuItem key={category.id} value={category.id}>
                      {category.name}
                    </MenuItem>
                  ))}
              </Select>
              {categoryIdError !== "" ? (
                <Typography
                  fontSize={10}
                  color={"red"}
                  sx={{ marginTop: "5px" }}
                >
                  {categoryIdError}
                </Typography>
              ) : null}
            </FormControl>
            <FormControl fullWidth size={"small"}>
              <InputLabel id="tech-label">Document Type</InputLabel>
              <Select
                labelId="tech-label"
                size="small"
                title="fileType"
                placeholder={"documentType"}
                label="documentType"
                style={{ width: "18rem" }}
                onChange={(event: any) => {
                  if (documentTypeError) {
                    setDocumentTypeError("");
                  }
                  setAddFileDetails((prev: any) => {
                    return {
                      ...prev,
                      fileTypeId: event.target.value,
                    };
                  });
                }}
              >
                {fileType &&
                  fileType.map((fileTp: any) => (
                    <MenuItem key={fileTp.id} value={fileTp.id}>
                      {fileTp.name}
                    </MenuItem>
                  ))}
              </Select>
              {documentTypeError !== "" ? (
                <Typography
                  fontSize={10}
                  color={"red"}
                  sx={{ marginTop: "5px" }}
                >
                  {documentTypeError}
                </Typography>
              ) : null}
            </FormControl>
            <Button
              component="label"
              role={undefined}
              variant="contained"
              tabIndex={1}
            >
              Select File
              <VisuallyHiddenInput
                type="file"
                onChange={(event: any) => {
                  setAddFileDetails((prev: any) => {
                    return {
                      ...prev,
                      documentFile: event.target.files[0],
                    };
                  });
                }}
              />
            </Button>
            {addFileDetail.documentFile !== null ? (
              <Typography sx={{ textWrap: "wrap" }}>
                {addFileDetail.documentFile.name}
              </Typography>
            ) : null}
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => {
              onCloseAddFile();
            }}
            variant={"outlined"}
          >
            Cancel
          </Button>
          {/* Conditionally render Backdrop based on the loading state */}
          {loading && (
            <Backdrop
              sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 1 }}
              open={loading}
            >
              <CircularProgress color="inherit" />
            </Backdrop>
          )}
          <Button
            onClick={() => onAddFileSave()}
            variant="contained"
            disabled={addFileDetail.documentFile == null || disable}
          >
            Save
          </Button>
        </DialogActions>
      </Dialog>
      <Dialog
        open={editDialogOpen}
        onClose={() => {
          setEditDialogOpen(false);
          setEditingFile({});
        }}
      >
        <DialogTitle>Edit File</DialogTitle>
        <DialogContent>
          <Stack spacing={3}>
            <TextField
              value={editingFile?.name || ""}
              label="File Name"
              variant="outlined"
              onChange={(event) =>
                setEditingFile((prev: any) => ({
                  ...prev,
                  name: event.target.value,
                }))
              }
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => {
              setEditDialogOpen(false);
              setEditingFile({});
            }}
          >
            Cancel
          </Button>
          <Button onClick={() => onSaveEdit()} variant="contained">
            Save
          </Button>
        </DialogActions>
      </Dialog>
      <Snackbar
        open={addFileError !== ""}
        autoHideDuration={8000}
        onClose={handleCloseSnackbar}
      >
        <Alert
          onClose={handleAlertClose}
          severity="error"
          variant="filled"
          sx={{ width: "100%" }}
        >
          {addFileError}
        </Alert>
      </Snackbar>
    </Grid>
  );
};
export default AllFiles;
