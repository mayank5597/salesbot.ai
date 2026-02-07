import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import {
  getApi,
  postApi,
  multipleDeleteApi,
  deleteApi,
  putApi,
  refreshToken,
} from "../../../../api/apiRouter";
import { useDispatch, useSelector } from "react-redux";
import { isEmptyObject } from "../../../../helpers/helper";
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
  Checkbox,
  Stack,
  TextField,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  tableCellClasses,
  styled,
  Paper,
  Tooltip,
  IconButton,
  DialogContentText,
} from "@mui/material";
import {
  saveOpenAddCategDialog,
  saveOpenDeleteCategDialog,
  saveSearchFieldFilter,
  saveOpenDeleteMultiCategDialog,
} from "../../../../redux/common";
import { Delete, EditOutlined } from "@mui/icons-material";

const ManageCategory = () => {
  const token = useSelector((state: any) => state.common.token);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const openAddCategDialog = useSelector(
    (state: any) => state.common.openAddCategDialog
  );
  const [categories, setCategories] = useState<any>([]);
  const [filteredCategories, setFilteredCategories] = useState<any>([]);
  const [rowIDToDelete, setRowIDToDelete] = useState("");
  const [selectedRows, setSelectedRows] = useState<string[]>([]);
  const [selectAll, setSelectAll] = useState(false);
  const [addCategoryDetails, setAddCategoryDetails] = useState<any>({
    categoryName: "",
    categoryVariationsList: "",
  });
  const [editCategoryDetails, setEditCategoryDetails] = useState<any>({
    id: "",
    categoryName: "",
    categoryVariationsList: "",
  });

  const [openEditCategDialog, setOpenEditCategDialog] = useState(false);
  const searchedText = useSelector((state: any) => state.common.searchedText);
  const columns = [
    {
      id: "0",
      name: "Category Name",
      field: "name",
    },
    {
      id: "1",
      name: "Variation Name",
      field: "variationNames",
    },
  ];

  const StyledTableCell = styled(TableCell)(({ theme }) => ({
    [`&.${tableCellClasses.head}`]: {},
    [`&.${tableCellClasses.body}`]: {
      fontSize: 14,
    },
  }));
  const StyledTableRow = styled(TableRow)(({ theme }) => ({
    "&:nth-of-type(odd)": {
      backgroundColor: "#EFF3F9",
    },
    "&:last-child td, &:last-child th": {
      border: 0,
    },
  }));

  const openEditDialog = (category: any) => {
    setEditCategoryDetails({
      id: category.id,
      categoryName: category.name,
      categoryVariationsList: category.variationNames,
    });
    setOpenEditCategDialog(true);
  };

  const onEditCategory = () => {
    const endpoint = `admins/categories/${editCategoryDetails.id}`;
    const body = JSON.stringify({
      categoryName: editCategoryDetails.categoryName,
      categoryVariationsList: editCategoryDetails.categoryVariationsList,
    });
    putApi(endpoint, true, token, {}, body)
      .then((res: any) => {
        if (res.status_code === 200) {
          setEditCategoryDetails({
            id: "",
            categoryName: "",
            categoryVariationsList: "",
          });
        }
        getAllCategories();
        setOpenEditCategDialog(false);
      })
      .catch((err: any) => {
        setLoading(false); // Set loading to false on error
        console.log(err);
      });
  };

  useEffect(() => {
    const filteredCat = categories?.filter((val: any) =>
      val?.name?.toLowerCase()?.includes(searchedText.trim()?.toLowerCase())
    );
    setFilteredCategories(filteredCat);
  }, [searchedText]);

  const getAllCategories = () => {
    getApi("admins/categories", true, token, {})
      .then((response: any) => {
        if (response.status_code === 200) {
          setCategories(response.data);
          setFilteredCategories(response.data);
        }
      })
      .catch((err: any) => {
        console.log(err);
        if (err.response.status == 401) {
          refreshToken(dispatch, navigate);
        }
      });
  };

  const onAddCategory = () => {
    setLoading(true); // Set loading to true when request starts
    postApi("admins/categories", true, token, {}, addCategoryDetails)
      .then((res: any) => {
        setLoading(false); // Set loading to false when request completes
        if (res.status_code === 200) {
          setAddCategoryDetails({
            categoryName: "",
            categoryVariationsList: "",
          });
        }
        getAllCategories();
        dispatch(saveOpenAddCategDialog({ openAddCategDialog: false }));
      })
      .catch((err: any) => {
        setLoading(false); // Set loading to false on error
        console.log(err);
      });
  };

  const toggleRowSelection = (id: string) => {
    if (selectedRows.includes(id)) {
      setSelectedRows(selectedRows.filter((rowID) => rowID !== id));
    } else {
      setSelectedRows([...selectedRows, id]);
    }
  };

  const toggleSelectAll = () => {
    setSelectAll(!selectAll);
    if (!selectAll) {
      setSelectedRows(
        filteredCategories && filteredCategories?.map((row: any) => row.id)
      );
    } else {
      setSelectedRows([]);
    }
  };

  const onDeleteFile = () => {
    deleteApi("admins/categories/" + rowIDToDelete, true, token)
      .then((res: any) => {
        if (res.status_code === 200) {
          setRowIDToDelete("");
          dispatch(saveOpenDeleteCategDialog({ openDeleteCategDialog: false }));
          getAllCategories();
        }
      })
      .catch((err: any) => {
        console.log(err);
      });
  };

  const handleDeleteAll = () => {
    const obj = { categoryIds: selectedRows.join(",") };
    const body = JSON.stringify(obj);
    multipleDeleteApi("admins/categories/deleteMultiple", true, token, {}, body)
      .then((res: any) => {
        if (res.status_code === 200) {
          getAllCategories();
        }
      })
      .catch((err: any) => {
        console.log(err);
      });
    setSelectedRows([]);
  };

  useEffect(() => {
    dispatch(saveOpenAddCategDialog({ openAddCategDialog: false }));
    dispatch(saveSearchFieldFilter({ searchedText: "" }));
    if (!isEmptyObject(token)) {
      getAllCategories();
    } else {
    }
  }, []);

  const openFileDelete = useSelector(
    (state: any) => state.common.openDeleteCategDialog
  );

  const openFileMultiDelete = useSelector(
    (state: any) => state.common.openDeleteMultiCategDialog
  );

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
          variant={"h5"}
          color={"#ffffff"}
          style={{
            marginBottom: "0.5rem",
            fontFamily: "Montserrat",
            fontWeight: "600",
          }}
        >
          Category List
        </Typography>
        <Button
          disabled={selectedRows.length === 0 || selectedRows.length === 1}
          onClick={() => {
            dispatch(
              saveOpenDeleteMultiCategDialog({
                openDeleteMultiCategDialog: true,
              })
            );
          }}
          variant={"contained"}
          sx={{
            textTransform: "capitalize",
            background: "#d32f2f",
            float: "right",
            margin: "10px 0",
          }}
        >
          Delete Selected
        </Button>
        <TableContainer
          component={Paper}
          elevation={0}
          sx={{ borderRadius: "4px", maxHeight: "25rem" }}
        >
          <Table aria-label="simple table" size={"small"} stickyHeader>
            <TableHead
              sx={{
                backgroundColor: "#26262C !important",
                borderRadius: "8px",
              }}
            >
              <TableRow
                sx={{
                  backgroundColor: "#26262C !important",
                  color: "#BCBFC5",
                }}
              >
                <StyledTableCell
                  sx={{
                    backgroundColor: "#26262C",
                  }}
                >
                  <Checkbox
                    checked={selectAll}
                    onChange={toggleSelectAll}
                    style={{ background: "#26262C", color: "#EEEEEE" }}
                  />
                </StyledTableCell>
                {columns &&
                  columns?.map((column: any) => (
                    <StyledTableCell
                      key={column.field}
                      align="left"
                      sx={{ backgroundColor: "#26262C ", color: "#BCBFC5" }}
                    >
                      {column.name}
                    </StyledTableCell>
                  ))}
                <StyledTableCell
                  align={"center"}
                  sx={{ backgroundColor: "#26262C", color: "#BCBFC5" }}
                >
                  {" "}
                  Actions
                </StyledTableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {Array.isArray(filteredCategories) &&
                filteredCategories.length > 0 &&
                filteredCategories?.map((row: any, index: any) => (
                  <StyledTableRow
                    key={index}
                    sx={{ backgroundColor: "#141518 ", color: "#BCBFC5" }}
                  >
                    <StyledTableCell
                      sx={{ background: "#141518", width: "100px" }}
                    >
                      <Checkbox
                        checked={selectedRows.includes(row.id)}
                        onChange={() => toggleRowSelection(row.id)}
                        style={{ background: "#141518", color: "#EEEEEE" }}
                      />
                      <IconButton onClick={() => openEditDialog(row)}>
                        <EditOutlined
                          style={{ color: "#EEEEEE", fontSize: "20px" }}
                        />
                      </IconButton>
                    </StyledTableCell>
                    {columns &&
                      columns?.map((column: any) => (
                        <StyledTableCell
                          key={column.field}
                          style={{
                            padding: "5px 17px",
                            backgroundColor: "#141518 ",
                            color: "#BCBFC5",
                          }}
                          align="left"
                        >
                          {column.field === "name"
                            ? row[column.field]
                            : column.field === "variationNames"
                            ? row[column.field]
                            : row[column.field]}
                        </StyledTableCell>
                      ))}
                    <StyledTableCell
                      align={"center"}
                      sx={{ background: "#141518" }}
                    >
                      <Stack
                        direction={"row"}
                        alignItems={"center"}
                        justifyContent={"center"}
                      >
                        <Tooltip title="Delete">
                          <IconButton
                            onClick={() => {
                              setRowIDToDelete(row["id"]);
                              dispatch(
                                saveOpenDeleteCategDialog({
                                  openDeleteCategDialog: true,
                                })
                              );
                            }}
                          >
                            <Delete color={"error"} />
                          </IconButton>
                        </Tooltip>
                        <Dialog
                          open={openFileDelete}
                          onClose={() => {
                            setRowIDToDelete("");
                            dispatch(
                              saveOpenDeleteCategDialog({
                                openDeleteCategDialog: false,
                              })
                            );
                          }}
                          BackdropProps={{ invisible: true }}
                        >
                          <DialogTitle>{"Delete Category"}</DialogTitle>
                          <DialogContent>
                            <DialogContentText id="alert-dialog-description">
                              Are you sure you want to delete the Category?
                            </DialogContentText>
                          </DialogContent>
                          <DialogActions>
                            <Button
                              onClick={() => {
                                setRowIDToDelete("");
                                dispatch(
                                  saveOpenDeleteCategDialog({
                                    openDeleteCategDialog: false,
                                  })
                                );
                              }}
                              variant={"outlined"}
                            >
                              Cancel
                            </Button>
                            <Button
                              onClick={() => onDeleteFile()}
                              variant={"contained"}
                            >
                              Delete
                            </Button>
                          </DialogActions>
                        </Dialog>
                        <Dialog
                          open={openFileMultiDelete}
                          onClose={() => {
                            setRowIDToDelete("");
                            dispatch(
                              saveOpenDeleteMultiCategDialog({
                                openDeleteMultiCategDialog: false,
                              })
                            );
                          }}
                          BackdropProps={{ invisible: true }}
                        >
                          <DialogTitle>{"Delete All Category"}</DialogTitle>
                          <DialogContent>
                            <DialogContentText id="alert-dialog-description">
                              Are you sure you want to delete all Category?
                            </DialogContentText>
                          </DialogContent>
                          <DialogActions>
                            <Button
                              onClick={() => {
                                setRowIDToDelete("");
                                dispatch(
                                  saveOpenDeleteMultiCategDialog({
                                    openDeleteMultiCategDialog: false,
                                  })
                                );
                              }}
                              variant={"outlined"}
                            >
                              Cancel
                            </Button>
                            <Button
                              onClick={() => handleDeleteAll()}
                              variant={"contained"}
                            >
                              Delete
                            </Button>
                          </DialogActions>
                        </Dialog>
                      </Stack>
                    </StyledTableCell>
                  </StyledTableRow>
                ))}
            </TableBody>
          </Table>
        </TableContainer>
        <Dialog
          open={openAddCategDialog}
          onClose={() => {
            dispatch(saveOpenAddCategDialog({ openAddCategDialog: false }));
          }}
        >
          <DialogTitle>
            <Typography variant={"h5"}>Add Category</Typography>
          </DialogTitle>
          <DialogContent>
            <Stack spacing={3}>
              <FormControl>
                <TextField
                  sx={{ width: "18rem" }}
                  placeholder={"Category Name"}
                  variant={"outlined"}
                  size={"small"}
                  onChange={(event: any) =>
                    setAddCategoryDetails((prev: any) => {
                      return {
                        ...prev,
                        categoryName: event.target.value,
                      };
                    })
                  }
                />
                <br />
                <textarea
                  placeholder={"Variation names"}
                  style={{ width: "18rem" }}
                  onChange={(event: any) =>
                    setAddCategoryDetails((prev: any) => {
                      return {
                        ...prev,
                        categoryVariationsList: event.target.value,
                      };
                    })
                  }
                />
              </FormControl>
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button
              onClick={() => {
                dispatch(saveOpenAddCategDialog({ openAddCategDialog: false }));
                setAddCategoryDetails({
                  categoryName: "",
                  categoryVariationsList: "",
                });
              }}
              variant={"outlined"}
            >
              Cancel
            </Button>
            {/* Conditionally render Backdrop based on the loading state */}
            {loading && (
              <Backdrop
                sx={{
                  color: "#fff",
                  zIndex: (theme) => theme.zIndex.drawer + 1,
                }}
                open={loading}
              >
                <CircularProgress color="inherit" />
              </Backdrop>
            )}
            <Button onClick={() => onAddCategory()} variant="contained">
              Save
            </Button>
          </DialogActions>
        </Dialog>
        <Dialog
          open={openEditCategDialog}
          onClose={() => {
            setOpenEditCategDialog(false);
            setEditCategoryDetails({
              id: "",
              categoryName: "",
              categoryVariationsList: "",
            });
          }}
        >
          <DialogTitle>Edit Category</DialogTitle>
          <DialogContent>
            <Stack spacing={3}>
              <FormControl>
                <TextField
                  sx={{ width: "18rem" }}
                  placeholder={"Category Name"}
                  variant={"outlined"}
                  size={"small"}
                  value={editCategoryDetails.categoryName}
                  onChange={(event: any) =>
                    setEditCategoryDetails((prev: any) => ({
                      ...prev,
                      categoryName: event.target.value,
                    }))
                  }
                />
                <br />
                <TextField
                  sx={{ width: "18rem" }}
                  placeholder={"Variation names"}
                  variant={"outlined"}
                  size={"small"}
                  value={editCategoryDetails.categoryVariationsList}
                  onChange={(event: any) =>
                    setEditCategoryDetails((prev: any) => ({
                      ...prev,
                      categoryVariationsList: event.target.value,
                    }))
                  }
                />
              </FormControl>
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button
              onClick={() => {
                setOpenEditCategDialog(false);
              }}
              variant={"outlined"}
            >
              Cancel
            </Button>
            <Button onClick={() => onEditCategory()} variant="contained">
              Update
            </Button>
          </DialogActions>
        </Dialog>
      </Grid>
    </Grid>
  );
};
export default ManageCategory;
