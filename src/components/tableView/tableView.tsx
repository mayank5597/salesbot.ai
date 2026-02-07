import {
  Delete,
  ExpandMore,
  FileDownloadOutlined,
  EditOutlined,
} from "@mui/icons-material";
import {
  Button,
  Checkbox,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  IconButton,
  Paper,
  Stack,
  styled,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  tableCellClasses,
  Tooltip,
  Menu,
  MenuItem,
} from "@mui/material";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import "./tableView.scss";
import {
  saveOpenDeleteFileDialog,
  saveOpenDeleteMultiFileDialog,
  saveOpenDeleteSowDialog,
} from "../../redux/common";
import {
  APP_BASE_URL,
  deleteApi,
  multipleDeleteApi,
} from "../../api/apiRouter";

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

const TableView = ({
  columns,
  data,
  getAllFiles,
  fileType,
  categories,
  isSowNDA,
  handleEdit,
  keyValFileType,
  keyValCategories,
  keyValSowNdaCategories,
  keyValCountries,
  isShowEditIcon = false,
}: any) => {
  const token = useSelector((state: any) => state.common.token);

  const dispatch = useDispatch();
  const [rowIDToDelete, setRowIDToDelete] = useState("");
  const [fileTypeFilter, setFileTypeFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [countryFilter, setCountryFilter] = useState("");
  const [filterApplied, setFilterApplied] = useState(false);
  const [filteredData, setFilteredData] = useState([]);
  const [selectedRows, setSelectedRows] = useState<string[]>([]);
  const [selectAll, setSelectAll] = useState(false);
  const [sowNdaCategories, setSowNdaCategories] = useState<any>([]);
  const [countries, setCountries] = useState<any>([]);
  const [fileTypeAnchorEl, setFileTypeAnchorEl] = useState<null | HTMLElement>(
    null
  );
  const [categoryAnchorEl, setCategoryAnchorEl] = useState<null | HTMLElement>(
    null
  );
  const [countryAnchorEl, setCountryAnchorEl] = useState<null | HTMLElement>(
    null
  );

  const onDownloadClick = (file: any) => {
    const link: any = document.createElement("a");
    link.download = file;
    link.href = APP_BASE_URL + "/api/v1/admins/files/download/name/" + file;

    document.body.appendChild(link);
    link.click();

    document.body.removeChild(link);
  };

  const handleFileTypeClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setFileTypeAnchorEl(event.currentTarget);
  };

  const handleFileTypeClose = () => {
    setFileTypeAnchorEl(null);
  };

  const handleCategoryClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setCategoryAnchorEl(event.currentTarget);
  };

  const handleCategoryClose = () => {
    setCategoryAnchorEl(null);
  };
  const handleCountryClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setCountryAnchorEl(event.currentTarget);
  };

  const handleCountryClose = () => {
    setCountryAnchorEl(null);
  };

  const handleFileTypeSelect = (fileType: string) => {
    setFileTypeFilter(fileType);
    setFileTypeAnchorEl(null);
  };

  const handleCategorySelect = (category: string) => {
    setCategoryFilter(category);
    setCategoryAnchorEl(null);
  };

  const handleCountrySelect = (country: string) => {
    setCountryFilter(country);
    setCountryAnchorEl(null);
  };

  const getCategoriesAndCountries = () => {
    if (isSowNDA && data) {
      console.log(data, "::::::Data");
      let categories = Array.from(
        new Set(
          data.map(
            (item: any) => keyValSowNdaCategories[item?.sow_nda_category]
          )
        )
      ).map((name) => ({ name }));
      let countries = Array.from(
        new Set(data.map((item: any) => keyValCountries[item?.country_id]))
      ).map((name) => ({ name }));
      setSowNdaCategories(categories);
      setCountries(countries);
    }
    console.log(sowNdaCategories, "::::categories");
  };

  useEffect(() => {
    console.log(fileTypeFilter, "**");
    if (fileTypeFilter && fileTypeFilter !== "FileType") {
      setFilteredData(
        data.filter((dt: any) => dt?.fileTypeDetails?.name === fileTypeFilter)
      );
      setFilterApplied(true);
    } else {
      setFilteredData([]);
      setFilterApplied(false);
    }
  }, [fileTypeFilter, data]);

  useEffect(() => {
    if (categoryFilter && categoryFilter !== "Category") {
      if (!isSowNDA) {
        setFilteredData(
          data.filter((dt: any) => dt?.category?.name === categoryFilter)
        );
      } else {
        console.log(data, ":::DATA");
        setFilteredData(
          data.filter(
            (dt: any) =>
              keyValSowNdaCategories[dt?.sow_nda_category] === categoryFilter
          )
        );
      }

      setFilterApplied(true);
    } else {
      setFilteredData([]);
      setFilterApplied(false);
    }
    getCategoriesAndCountries();
  }, [categoryFilter, data]);

  useEffect(() => {
    if (countryFilter && countryFilter !== "Country") {
      setFilteredData(
        data.filter(
          (dt: any) => keyValCountries[dt?.country_id] === countryFilter
        )
      );
      setFilterApplied(true);
    } else {
      setFilteredData([]);
      setFilterApplied(false);
    }
  }, [countryFilter, data]);

  useEffect(() => {
    dispatch(saveOpenDeleteFileDialog({ openDeleteFileDialog: false }));
  }, []);

  const openFileDelete = useSelector(
    (state: any) => state.common.openDeleteFileDialog
  );

  const openMultiFileDelete = useSelector(
    (state: any) => state.common.openDeleteMultiFileDialog
  );

  const toggleSelectAll = () => {
    setSelectAll(!selectAll);
    if (!selectAll) {
      setSelectedRows(data.map((row: any) => row.id));
    } else {
      setSelectedRows([]);
    }
  };

  const toggleRowSelection = (id: string) => {
    if (selectedRows.includes(id)) {
      setSelectedRows(selectedRows.filter((rowID) => rowID !== id));
    } else {
      setSelectedRows([...selectedRows, id]);
    }
  };

  const onDeleteSow = () => {
    deleteApi("admins/sowNda/" + rowIDToDelete, true, token)
      .then((res: any) => {
        if (res.status_code === 200) {
          dispatch(saveOpenDeleteSowDialog({ openDeleteSowDialog: false }));
          getAllFiles();
        }
      })
      .catch((err: any) => {
        console.log(err);
      });
    setRowIDToDelete("");
  };

  const openSowDelete = useSelector(
    (state: any) => state.common.openDeleteSowDialog
  );

  const onDeleteFile = () => {
    deleteApi("admins/files/" + rowIDToDelete, true, token)
      .then((res: any) => {
        if (res.status_code === 200) {
          dispatch(saveOpenDeleteFileDialog({ openDeleteFileDialog: false }));
          getAllFiles();
        }
      })
      .catch((err: any) => {
        console.log(err);
      });
    setRowIDToDelete("");
  };

  const handleDeleteAll = () => {
    const obj = { fileIds: selectedRows.join(",") };
    const body = JSON.stringify(obj);
    dispatch(
      saveOpenDeleteMultiFileDialog({ openDeleteMultiFileDialog: false })
    );
    multipleDeleteApi("admins/files/deleteMultiple", true, token, {}, body)
      .then((res: any) => {
        if (res.status_code === 200) {
          getAllFiles();
        }
      })
      .catch((err: any) => {
        console.log(err);
      });
    setSelectedRows([]);
  };

  const EditIcon = ({ row }: { row: any }) => {
    return isShowEditIcon ? (
      <IconButton onClick={() => handleEdit(row)}>
        <EditOutlined style={{ color: "#EEEEEE", fontSize: "20px" }} />
      </IconButton>
    ) : null;
  };

  return (
    <div>
      <Button
        disabled={selectedRows.length === 0 || selectedRows.length === 1}
        onClick={() => {
          dispatch(
            saveOpenDeleteMultiFileDialog({
              openDeleteMultiFileDialog: true,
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
      <Dialog
        open={openMultiFileDelete}
        onClose={() => {
          setRowIDToDelete("");
          dispatch(
            saveOpenDeleteMultiFileDialog({
              openDeleteMultiFileDialog: false,
            })
          );
        }}
        BackdropProps={{ invisible: true }}
      >
        <DialogTitle>{"Delete All Files"}</DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            Are you sure you want to delete all files?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => {
              setRowIDToDelete("");
              dispatch(
                saveOpenDeleteMultiFileDialog({
                  openDeleteMultiFileDialog: false,
                })
              );
            }}
            variant={"outlined"}
          >
            Cancel
          </Button>
          <Button onClick={() => handleDeleteAll()} variant={"contained"}>
            Delete
          </Button>
        </DialogActions>
      </Dialog>
      <TableContainer
        component={Paper}
        elevation={0}
        sx={{ borderRadius: "4px", maxHeight: "25rem" }}
      >
        <Table aria-label="simple table" size={"small"} stickyHeader>
          <TableHead
            sx={{ backgroundColor: "#26262C !important", borderRadius: "8px" }}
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
                columns?.map((column: any) =>
                  column.name === "FileType" ||
                  column.name === "Category" ||
                  column.name === "Country" ? (
                    column.name === "FileType" ? (
                      <StyledTableCell
                        key={column.field}
                        align="left"
                        sx={{ backgroundColor: "#26262C ", color: "#BCBFC5" }}
                      >
                        {column.name}
                        <IconButton
                          aria-controls="file-type-menu"
                          aria-haspopup="true"
                          onClick={handleFileTypeClick}
                        >
                          <ExpandMore />
                        </IconButton>
                        <Menu
                          id="file-type-menu"
                          anchorEl={fileTypeAnchorEl}
                          open={Boolean(fileTypeAnchorEl)}
                          onClose={handleFileTypeClose}
                        >
                          {fileType?.map((filetype: any, index: any) => (
                            <MenuItem
                              key={index}
                              onClick={() =>
                                handleFileTypeSelect(filetype.name)
                              }
                            >
                              {filetype.name}
                            </MenuItem>
                          ))}
                        </Menu>
                      </StyledTableCell>
                    ) : column.name === "Category" ? (
                      isSowNDA ? (
                        <StyledTableCell
                          key={column.field}
                          align="left"
                          sx={{ backgroundColor: "#26262C", color: "#BCBFC5" }}
                        >
                          {column.name}
                          <IconButton
                            aria-controls="category-menu"
                            aria-haspopup="true"
                            onClick={handleCategoryClick}
                          >
                            <ExpandMore />
                          </IconButton>
                          <Menu
                            id="category-menu"
                            anchorEl={categoryAnchorEl}
                            open={Boolean(categoryAnchorEl)}
                            onClose={handleCategoryClose}
                          >
                            {sowNdaCategories?.map(
                              (category: any, index: any) => (
                                <MenuItem
                                  key={index}
                                  onClick={() =>
                                    handleCategorySelect(category.name)
                                  }
                                >
                                  {category.name}
                                </MenuItem>
                              )
                            )}
                          </Menu>
                        </StyledTableCell>
                      ) : (
                        <StyledTableCell
                          key={column.field}
                          align="left"
                          sx={{ backgroundColor: "#26262C", color: "#BCBFC5" }}
                        >
                          {column.name}
                          <IconButton
                            aria-controls="category-menu"
                            aria-haspopup="true"
                            onClick={handleCategoryClick}
                          >
                            <ExpandMore />
                          </IconButton>
                          <Menu
                            id="category-menu"
                            anchorEl={categoryAnchorEl}
                            open={Boolean(categoryAnchorEl)}
                            onClose={handleCategoryClose}
                          >
                            {categories?.map((category: any, index: any) => (
                              <MenuItem
                                key={index}
                                onClick={() =>
                                  handleCategorySelect(category.name)
                                }
                              >
                                {category.name}
                              </MenuItem>
                            ))}
                          </Menu>
                        </StyledTableCell>
                      )
                    ) : (
                      <StyledTableCell
                        key={column.field}
                        align="left"
                        sx={{ backgroundColor: "#26262C", color: "#BCBFC5" }}
                      >
                        {column.name}
                        <IconButton
                          aria-controls="Country-menu"
                          aria-haspopup="true"
                          onClick={handleCountryClick}
                        >
                          <ExpandMore />
                        </IconButton>
                        <Menu
                          id="country-menu"
                          anchorEl={countryAnchorEl}
                          open={Boolean(countryAnchorEl)}
                          onClose={handleCountryClose}
                        >
                          {countries?.map((country: any, index: any) => (
                            <MenuItem
                              key={index}
                              onClick={() => handleCountrySelect(country.name)}
                            >
                              {country.name}
                            </MenuItem>
                          ))}
                        </Menu>
                      </StyledTableCell>
                    )
                  ) : (
                    <StyledTableCell
                      key={column.field}
                      align="left"
                      sx={{ backgroundColor: "#26262C ", color: "#BCBFC5" }}
                    >
                      {column.name}
                    </StyledTableCell>
                  )
                )}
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
            {filterApplied
              ? isSowNDA
                ? Array.isArray(filteredData) &&
                  filteredData.length > 0 &&
                  filteredData.map((row: any, index: any) => (
                    <StyledTableRow
                      key={index}
                      sx={{
                        backgroundColor: "#141518",
                      }}
                    >
                      <StyledTableCell
                        sx={{
                          backgroundColor: "#141518",
                        }}
                      >
                        <Checkbox
                          checked={selectedRows.includes(row.id)}
                          onChange={() => toggleRowSelection(row.id)}
                          style={{ background: "#141518", color: "#EEEEEE" }}
                        />
                      </StyledTableCell>
                      {columns &&
                        columns.map((column: any) => (
                          <StyledTableCell
                            key={column.field}
                            style={{
                              padding: "5px 17px",
                              backgroundColor: "#141518",
                              color: "#EEEEEE",
                            }}
                            align="left"
                          >
                            {column.name === "Category"
                              ? keyValSowNdaCategories[row[column.field]]
                              : column.name === "Country"
                              ? keyValCountries[row[column.field]]
                              : row[column.field]}
                          </StyledTableCell>
                        ))}
                      <StyledTableCell
                        align={"center"}
                        style={{ backgroundColor: "#141518", color: "#EEEEEE" }}
                      >
                        <Stack
                          direction={"row"}
                          alignItems={"center"}
                          justifyContent={"center"}
                          style={{
                            backgroundColor: "#141518",
                            color: "#EEEEEE",
                          }}
                        >
                          {isSowNDA ? (
                            <Tooltip title="Delete">
                              <IconButton
                                onClick={() => {
                                  setRowIDToDelete(row["id"]);
                                  dispatch(
                                    saveOpenDeleteSowDialog({
                                      openDeleteSowDialog: true,
                                    })
                                  );
                                }}
                              >
                                <Delete color={"error"} />
                              </IconButton>
                            </Tooltip>
                          ) : (
                            <>
                              <Tooltip title="Download">
                                <IconButton
                                  onClick={() =>
                                    onDownloadClick(row["document_file"])
                                  }
                                >
                                  <FileDownloadOutlined
                                    sx={{ color: "#EEEEEE" }}
                                  />
                                </IconButton>
                              </Tooltip>
                              <Tooltip title="Delete">
                                <IconButton
                                  onClick={() => {
                                    setRowIDToDelete(row["id"]);
                                    dispatch(
                                      saveOpenDeleteFileDialog({
                                        openDeleteFileDialog: true,
                                      })
                                    );
                                  }}
                                >
                                  <Delete color={"error"} />
                                </IconButton>
                              </Tooltip>
                            </>
                          )}

                          <Dialog
                            open={openFileDelete}
                            onClose={() => {
                              setRowIDToDelete("");
                              dispatch(
                                saveOpenDeleteFileDialog({
                                  openDeleteFileDialog: false,
                                })
                              );
                            }}
                            BackdropProps={{ invisible: true }}
                          >
                            <DialogTitle>{"Delete File"}</DialogTitle>
                            <DialogContent>
                              <DialogContentText id="alert-dialog-description">
                                Are you sure you want to delete the file?
                              </DialogContentText>
                            </DialogContent>
                            <DialogActions>
                              <Button
                                onClick={() => {
                                  setRowIDToDelete("");
                                  dispatch(
                                    saveOpenDeleteFileDialog({
                                      openDeleteFileDialog: false,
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
                            open={openSowDelete}
                            onClose={() => {
                              setRowIDToDelete("");
                              dispatch(
                                saveOpenDeleteSowDialog({
                                  openDeleteSowDialog: false,
                                })
                              );
                            }}
                            BackdropProps={{ invisible: true }}
                          >
                            <DialogTitle>{"Delete SOW/NDA File"}</DialogTitle>
                            <DialogContent>
                              <DialogContentText id="alert-dialog-description">
                                Are you sure you want to delete the SOW/NDA
                                File?
                              </DialogContentText>
                            </DialogContent>
                            <DialogActions>
                              <Button
                                onClick={() => {
                                  setRowIDToDelete("");
                                  dispatch(
                                    saveOpenDeleteSowDialog({
                                      openDeleteSowDialog: false,
                                    })
                                  );
                                }}
                                variant={"outlined"}
                              >
                                Cancel
                              </Button>
                              <Button
                                onClick={() => onDeleteSow()}
                                variant={"contained"}
                              >
                                Delete
                              </Button>
                            </DialogActions>
                          </Dialog>
                        </Stack>
                      </StyledTableCell>
                    </StyledTableRow>
                  ))
                : Array.isArray(filteredData) &&
                  filteredData.length > 0 &&
                  filteredData.map((row: any, index: any) => (
                    <StyledTableRow
                      key={index}
                      sx={{
                        backgroundColor: "#141518",
                      }}
                    >
                      <StyledTableCell
                        sx={{
                          backgroundColor: "#141518",
                        }}
                      >
                        <Checkbox
                          checked={selectedRows.includes(row.id)}
                          onChange={() => toggleRowSelection(row.id)}
                          style={{
                            backgroundColor: "#141518",
                            color: "#EEEEEE",
                          }}
                        />
                        <EditIcon row={row} />
                      </StyledTableCell>
                      {columns &&
                        columns.map((column: any) => (
                          <StyledTableCell
                            key={column.field}
                            style={{
                              padding: "5px 17px",
                              backgroundColor: "#141518",
                              color: "#EEEEEE",
                            }}
                            align="left"
                          >
                            {column.name === "Type"
                              ? row[column.field]
                                  ?.substr(row[column.field])
                                  ?.split(".")
                                  .pop()
                                  .toUpperCase()
                              : column.name === "Last Updated"
                              ? row[column.field]
                                ? new Date(
                                    row[column.field]
                                  ).toLocaleDateString()
                                : ""
                              : column.field === "file_type"
                              ? keyValFileType[row[column.field]]
                              : column.field === "category_id"
                              ? keyValCategories[row[column.field]]
                              : row[column.field]}
                          </StyledTableCell>
                        ))}
                      <StyledTableCell
                        align={"center"}
                        style={{ backgroundColor: "#26262C", color: "#EEEEEE" }}
                      >
                        <Stack
                          direction={"row"}
                          alignItems={"center"}
                          justifyContent={"center"}
                          style={{
                            backgroundColor: "#141518",
                            color: "#EEEEEE",
                          }}
                        >
                          {columns.length === 5 ? (
                            <>
                              <Tooltip title="Download">
                                <IconButton
                                  onClick={() =>
                                    onDownloadClick(row["document_file"])
                                  }
                                >
                                  <FileDownloadOutlined
                                    sx={{ color: "#EEEEEE" }}
                                  />
                                </IconButton>
                              </Tooltip>
                              <Tooltip title="Delete">
                                <IconButton
                                  onClick={() => {
                                    setRowIDToDelete(row["id"]);
                                    dispatch(
                                      saveOpenDeleteFileDialog({
                                        openDeleteFileDialog: true,
                                      })
                                    );
                                  }}
                                >
                                  <Delete color={"error"} />
                                </IconButton>
                              </Tooltip>{" "}
                            </>
                          ) : (
                            <>
                              <Tooltip title="Delete">
                                <IconButton
                                  onClick={() => {
                                    setRowIDToDelete(row["id"]);
                                    dispatch(
                                      saveOpenDeleteSowDialog({
                                        openDeleteSowDialog: true,
                                      })
                                    );
                                  }}
                                >
                                  <Delete color={"error"} />
                                </IconButton>
                              </Tooltip>{" "}
                            </>
                          )}

                          <Dialog
                            open={openFileDelete}
                            onClose={() => {
                              setRowIDToDelete("");
                              dispatch(
                                saveOpenDeleteFileDialog({
                                  openDeleteFileDialog: false,
                                })
                              );
                            }}
                            BackdropProps={{ invisible: true }}
                          >
                            <DialogTitle>{"Delete File"}</DialogTitle>
                            <DialogContent>
                              <DialogContentText id="alert-dialog-description">
                                Are you sure you want to delete the file?
                              </DialogContentText>
                            </DialogContent>
                            <DialogActions>
                              <Button
                                onClick={() => {
                                  setRowIDToDelete("");
                                  dispatch(
                                    saveOpenDeleteFileDialog({
                                      openDeleteFileDialog: false,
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
                        </Stack>
                      </StyledTableCell>
                    </StyledTableRow>
                  ))
              : isSowNDA
              ? Array.isArray(data) &&
                data.length > 0 &&
                data.map((row: any, index: any) => (
                  <StyledTableRow
                    key={index}
                    sx={{
                      backgroundColor: "#141518",
                    }}
                  >
                    <StyledTableCell
                      sx={{
                        backgroundColor: "#141518",
                      }}
                    >
                      <Checkbox
                        checked={selectedRows.includes(row.id)}
                        onChange={() => toggleRowSelection(row.id)}
                        style={{ background: "#141518", color: "#EEEEEE" }}
                      />
                    </StyledTableCell>
                    {columns &&
                      columns.map((column: any) => (
                        <StyledTableCell
                          key={column.field}
                          style={{
                            padding: "5px 17px",
                            backgroundColor: "#141518",
                            color: "#EEEEEE",
                          }}
                          align="left"
                        >
                          {column.name === "Category"
                            ? keyValSowNdaCategories[row[column.field]]
                            : column.name === "Country"
                            ? keyValCountries[row[column.field]]
                            : row[column.field]}
                        </StyledTableCell>
                      ))}
                    <StyledTableCell
                      align={"center"}
                      style={{ backgroundColor: "#141518", color: "#EEEEEE" }}
                    >
                      <Stack
                        direction={"row"}
                        alignItems={"center"}
                        justifyContent={"center"}
                        style={{ backgroundColor: "#141518", color: "#EEEEEE" }}
                      >
                        {isSowNDA ? (
                          <Tooltip title="Delete">
                            <IconButton
                              onClick={() => {
                                setRowIDToDelete(row["id"]);
                                dispatch(
                                  saveOpenDeleteSowDialog({
                                    openDeleteSowDialog: true,
                                  })
                                );
                              }}
                            >
                              <Delete color={"error"} />
                            </IconButton>
                          </Tooltip>
                        ) : (
                          <>
                            <Tooltip title="Download">
                              <IconButton
                                onClick={() =>
                                  onDownloadClick(row["document_file"])
                                }
                              >
                                <FileDownloadOutlined
                                  sx={{ color: "#EEEEEE" }}
                                />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="Delete">
                              <IconButton
                                onClick={() => {
                                  setRowIDToDelete(row["id"]);
                                  dispatch(
                                    saveOpenDeleteFileDialog({
                                      openDeleteFileDialog: true,
                                    })
                                  );
                                }}
                              >
                                <Delete color={"error"} />
                              </IconButton>
                            </Tooltip>
                          </>
                        )}

                        <Dialog
                          open={openFileDelete}
                          onClose={() => {
                            setRowIDToDelete("");
                            dispatch(
                              saveOpenDeleteFileDialog({
                                openDeleteFileDialog: false,
                              })
                            );
                          }}
                          BackdropProps={{ invisible: true }}
                        >
                          <DialogTitle>{"Delete File"}</DialogTitle>
                          <DialogContent>
                            <DialogContentText id="alert-dialog-description">
                              Are you sure you want to delete the file?
                            </DialogContentText>
                          </DialogContent>
                          <DialogActions>
                            <Button
                              onClick={() => {
                                setRowIDToDelete("");
                                dispatch(
                                  saveOpenDeleteFileDialog({
                                    openDeleteFileDialog: false,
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
                          open={openSowDelete}
                          onClose={() => {
                            setRowIDToDelete("");
                            dispatch(
                              saveOpenDeleteSowDialog({
                                openDeleteSowDialog: false,
                              })
                            );
                          }}
                          BackdropProps={{ invisible: true }}
                        >
                          <DialogTitle>{"Delete SOW/NDA File"}</DialogTitle>
                          <DialogContent>
                            <DialogContentText id="alert-dialog-description">
                              Are you sure you want to delete the SOW/NDA File?
                            </DialogContentText>
                          </DialogContent>
                          <DialogActions>
                            <Button
                              onClick={() => {
                                setRowIDToDelete("");
                                dispatch(
                                  saveOpenDeleteSowDialog({
                                    openDeleteSowDialog: false,
                                  })
                                );
                              }}
                              variant={"outlined"}
                            >
                              Cancel
                            </Button>
                            <Button
                              onClick={() => onDeleteSow()}
                              variant={"contained"}
                            >
                              Delete
                            </Button>
                          </DialogActions>
                        </Dialog>
                      </Stack>
                    </StyledTableCell>
                  </StyledTableRow>
                ))
              : Array.isArray(data) &&
                data.length > 0 &&
                data.map((row: any, index: any) => (
                  <StyledTableRow
                    key={index}
                    sx={{
                      backgroundColor: "#141518",
                    }}
                  >
                    <StyledTableCell
                      sx={{
                        backgroundColor: "#141518",
                      }}
                    >
                      <Checkbox
                        checked={selectedRows.includes(row.id)}
                        onChange={() => toggleRowSelection(row.id)}
                        style={{ background: "#141518", color: "#EEEEEE" }}
                      />
                      <EditIcon row={row} />
                    </StyledTableCell>
                    {columns &&
                      columns.map((column: any) => (
                        <StyledTableCell
                          key={column.field}
                          style={{
                            padding: "5px 17px",
                            backgroundColor: "#141518",
                            color: "#EEEEEE",
                          }}
                          align="left"
                        >
                          {column.name === "Type"
                            ? row[column.field]
                                ?.substr(row[column.field])
                                ?.split(".")
                                .pop()
                                .toUpperCase()
                            : column.name === "Last Updated"
                            ? row[column.field]
                              ? new Date(row[column.field]).toLocaleDateString()
                              : ""
                            : column.field === "file_type"
                            ? keyValFileType[row[column.field]]
                            : column.field == "category_id"
                            ? keyValCategories[row[column.field]]
                            : row[column.field]}
                        </StyledTableCell>
                      ))}
                    <StyledTableCell
                      align={"center"}
                      style={{ backgroundColor: "#141518", color: "#EEEEEE" }}
                    >
                      <Stack
                        direction={"row"}
                        alignItems={"center"}
                        justifyContent={"center"}
                        style={{ backgroundColor: "#141518", color: "#EEEEEE" }}
                      >
                        {isSowNDA ? (
                          <Tooltip title="Delete">
                            <IconButton
                              onClick={() => {
                                setRowIDToDelete(row["id"]);
                                dispatch(
                                  saveOpenDeleteSowDialog({
                                    openDeleteSowDialog: true,
                                  })
                                );
                              }}
                            >
                              <Delete color={"error"} />
                            </IconButton>
                          </Tooltip>
                        ) : (
                          <>
                            <Tooltip title="Download">
                              <IconButton
                                onClick={() =>
                                  onDownloadClick(row["document_file"])
                                }
                              >
                                <FileDownloadOutlined
                                  sx={{ color: "#EEEEEE" }}
                                />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="Delete">
                              <IconButton
                                onClick={() => {
                                  setRowIDToDelete(row["id"]);
                                  dispatch(
                                    saveOpenDeleteFileDialog({
                                      openDeleteFileDialog: true,
                                    })
                                  );
                                }}
                              >
                                <Delete color={"error"} />
                              </IconButton>
                            </Tooltip>
                          </>
                        )}

                        <Dialog
                          open={openFileDelete}
                          onClose={() => {
                            setRowIDToDelete("");
                            dispatch(
                              saveOpenDeleteFileDialog({
                                openDeleteFileDialog: false,
                              })
                            );
                          }}
                          BackdropProps={{ invisible: true }}
                        >
                          <DialogTitle>{"Delete File"}</DialogTitle>
                          <DialogContent>
                            <DialogContentText id="alert-dialog-description">
                              Are you sure you want to delete the file?
                            </DialogContentText>
                          </DialogContent>
                          <DialogActions>
                            <Button
                              onClick={() => {
                                setRowIDToDelete("");
                                dispatch(
                                  saveOpenDeleteFileDialog({
                                    openDeleteFileDialog: false,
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
                          open={openSowDelete}
                          onClose={() => {
                            setRowIDToDelete("");
                            dispatch(
                              saveOpenDeleteSowDialog({
                                openDeleteSowDialog: false,
                              })
                            );
                          }}
                          BackdropProps={{ invisible: true }}
                        >
                          <DialogTitle>{"Delete SOW/NDA File"}</DialogTitle>
                          <DialogContent>
                            <DialogContentText id="alert-dialog-description">
                              Are you sure you want to delete the SOW/NDA File?
                            </DialogContentText>
                          </DialogContent>
                          <DialogActions>
                            <Button
                              onClick={() => {
                                setRowIDToDelete("");
                                dispatch(
                                  saveOpenDeleteSowDialog({
                                    openDeleteSowDialog: false,
                                  })
                                );
                              }}
                              variant={"outlined"}
                            >
                              Cancel
                            </Button>
                            <Button
                              onClick={() => onDeleteSow()}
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
    </div>
  );
};

export default TableView;
