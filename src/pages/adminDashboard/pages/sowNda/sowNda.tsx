import React, { useEffect, useState } from "react";
import {
  getApi,
  postApi,
  deleteApi,
  refreshToken,
} from "../../../../api/apiRouter";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { getkeyValPair, isEmptyObject } from "../../../../helpers/helper";
import Backdrop from "@mui/material/Backdrop";
import CircularProgress from "@mui/material/CircularProgress";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import TableView from "../../../../components/tableView";
import {
  saveOpenAddSowDialog,
  saveSearchFieldFilter,
} from "../../../../redux/common";

const SowNda = () => {
  const token = useSelector((state: any) => state.common.token);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [sow, setSOW] = useState<Array<any>>([]);
  const [filteredSow, setFilteredSow] = useState<Array<any>>([]);
  const openAddSowDialog = useSelector(
    (state: any) => state.common.openAddSowDialog
  );
  const [categories, setCategories] = useState<any>([]);
  const [countries, setCountries] = useState<any>([]);
  const [keyValCountries, setKeyValCountries] = useState<any>();
  const [keyValSowNdaCategories, setKeyValSowNdaCategories] = useState<any>();

  const [addSOWDetail, setAddsowDetails] = useState<any>({
    projectName: "",
    client: "",
    sowNdaCategory: "",
    countryId: "",
  });
  const [sowNameError, setSOWNameError] = useState<any>("");
  const [sowclientError, setSOWClientError] = useState<any>("");
  const [sowCategoryError, setSOWCategoryError] = useState<any>("");
  const [sowCountryIdError, setSOWCountryIdError] = useState<any>("");

  const searchedText = useSelector((state: any) => state.common.searchedText);
  const columns = [
    {
      id: "0",
      name: "Project Name",
      field: "project_name",
    },
    {
      id: "01",
      name: "Client",
      field: "client",
    },
    {
      id: "02",
      name: "Category",
      field: "sow_nda_category",
    },
    {
      id: "03",
      name: "Country",
      field: "country_id",
    },
  ];

  const getAllSOW = () => {
    getApi("admins/sowNda", true, token, {})
      .then((response: any) => {
        if (response.status_code === 200) {
          for (const sow of response.data) {
            console.log("data", sow);
            categories.map((category: any) => {
              console.log("category", category);
              if (sow["sowNdaCategory"] === category.id) {
                sow["sowNdaCategory"] = category.name;
              }
            });
          }
          setSOW(response.data);
          setFilteredSow(response.data);
        }
      })
      .catch((err: any) => {
        console.log(err);
      });
  };

  const getSowCategories = () => {
    getApi("admins/sowNdaCategories", true, token, {})
      .then((res: any) => {
        if (res.status_code === 200) {
          setCategories(res.data);
          getAllSOW();
          setKeyValSowNdaCategories(getkeyValPair(res.data));
        }
      })
      .catch((error: any) => {
        console.log(error);
        if (error.response.status == 401) {
          refreshToken(dispatch, navigate);
        }
      });
  };

  const getSowCountry = () => {
    getApi("admins/countries", true, token, {})
      .then((res: any) => {
        if (res.status_code === 200) {
          setCountries(res.data);
          getAllSOW();
          setKeyValCountries(getkeyValPair(res.data));
        }
      })
      .catch((error: any) => {
        console.log(error);
      });
  };
  const validateAddSOWField = () => {
    let error = false;
    let errorString = "Invalid Field";

    if (addSOWDetail.projectName === "") {
      setSOWNameError(errorString);
      error = true;
    }
    if (addSOWDetail.client === "") {
      setSOWClientError(errorString);
      error = true;
    }
    if (addSOWDetail.sowNdaCategory === "") {
      setSOWCategoryError(errorString);
      error = true;
    }
    if (addSOWDetail.countryId === "") {
      setSOWCountryIdError(errorString);
      error = true;
    }
    return error;
  };
  const onAddSOW = () => {
    if (validateAddSOWField()) {
      return;
    }
    setLoading(true); // Set loading to true when request starts
    postApi("admins/sowNda", true, token, {}, addSOWDetail)
      .then((res: any) => {
        setLoading(false); // Set loading to false when request completes
        if (res.status_code === 200) {
          setAddsowDetails({
            projectName: "",
            client: "",
            sowNdaCategory: "",
            countryId: "",
          });
        }
        dispatch(saveOpenAddSowDialog({ openAddSowDialog: false }));
        getAllSOW();
      })
      .catch((err: any) => {
        setLoading(false); // Set loading to false on error
        console.log(err);
      });
  };

  useEffect(() => {
    dispatch(saveOpenAddSowDialog({ openAddSowDialog: false }));
    dispatch(saveSearchFieldFilter({ searchedText: "" }));
    if (!isEmptyObject(token)) {
      getSowCategories();
      getSowCountry();
    } else {
    }
  }, []);

  useEffect(() => {
    const filteredFile = sow?.filter((val) =>
      val?.project_name
        ?.toLowerCase()
        ?.includes(searchedText.trim()?.toLowerCase())
    );

    setFilteredSow(filteredFile);
  }, [searchedText]);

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
            fontFamily: "Montserrat !important",
            fontWeight: "600",
          }}
        >
          SOW/NDA List
        </Typography>
        {keyValSowNdaCategories && keyValCountries && (
          <TableView
            data={filteredSow}
            columns={columns}
            getAllFiles={getAllSOW}
            isSowNDA={true}
            keyValSowNdaCategories={keyValSowNdaCategories}
            categories={categories}
            keyValCountries={keyValCountries}
          />
        )}
        <Dialog
          open={openAddSowDialog}
          onClose={() => {
            dispatch(saveOpenAddSowDialog({ openAddSowDialog: false }));
          }}
        >
          <DialogTitle>
            <Typography variant={"h5"}>Add SOW/NDA</Typography>
          </DialogTitle>
          <DialogContent>
            <Stack spacing={3}>
              <FormControl>
                <TextField
                  sx={{ width: "18rem" }}
                  placeholder={"Project Name"}
                  variant={"outlined"}
                  size={"small"}
                  onChange={(event: any) => {
                    if (sowNameError) {
                      setSOWNameError("");
                    }

                    setAddsowDetails((prev: any) => {
                      return {
                        ...prev,
                        projectName: event.target.value,
                      };
                    });
                  }}
                />
                {sowNameError !== "" ? (
                  <Typography
                    fontSize={10}
                    color={"red"}
                    sx={{ marginTop: "5px" }}
                  >
                    {sowNameError}
                  </Typography>
                ) : null}
              </FormControl>
              <TextField
                sx={{ width: "18rem" }}
                placeholder={"Client"}
                variant={"outlined"}
                size={"small"}
                onChange={(event: any) => {
                  if (sowclientError) {
                    setSOWClientError("");
                  }
                  setAddsowDetails((prev: any) => {
                    return {
                      ...prev,
                      client: event.target.value,
                    };
                  });
                }}
              />
              {sowclientError !== "" ? (
                <Typography
                  fontSize={10}
                  color={"red"}
                  sx={{ marginTop: "5px" }}
                >
                  {sowclientError}
                </Typography>
              ) : null}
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
                    if (sowCategoryError) {
                      setSOWCategoryError("");
                    }
                    setAddsowDetails((prev: any) => {
                      return {
                        ...prev,
                        sowNdaCategory: event.target.value,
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
                {sowCategoryError !== "" ? (
                  <Typography
                    fontSize={10}
                    color={"red"}
                    sx={{ marginTop: "5px" }}
                  >
                    {sowCategoryError}
                  </Typography>
                ) : null}
              </FormControl>
              <FormControl fullWidth size={"small"}>
                <InputLabel id="tech-label">Country</InputLabel>
                <Select
                  labelId="tech-label"
                  size="small"
                  title="Country"
                  placeholder={"Country"}
                  label="Country"
                  style={{ width: "18rem" }}
                  onChange={(event: any) => {
                    if (sowCountryIdError) {
                      setSOWCountryIdError("");
                    }
                    setAddsowDetails((prev: any) => {
                      return {
                        ...prev,
                        countryId: event.target.value,
                      };
                    });
                  }}
                >
                  {countries &&
                    countries.map((country: any) => (
                      <MenuItem key={country.id} value={country.id}>
                        {country.name}
                      </MenuItem>
                    ))}
                </Select>
                {sowCountryIdError !== "" ? (
                  <Typography
                    fontSize={10}
                    color={"red"}
                    sx={{ marginTop: "5px" }}
                  >
                    {sowCountryIdError}
                  </Typography>
                ) : null}
              </FormControl>
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button
              onClick={() => {
                dispatch(saveOpenAddSowDialog({ openAddSowDialog: false }));
                setAddsowDetails({
                  projectName: "",
                  client: "",
                  sowNdaCategory: "",
                  countryId: "",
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
            <Button onClick={() => onAddSOW()} variant="contained">
              Save
            </Button>
          </DialogActions>
        </Dialog>
      </Grid>
    </Grid>
  );
};
export default SowNda;
