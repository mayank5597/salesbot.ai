import React, { useEffect, useState } from "react";
import { getApi, postApi, refreshToken } from "../../../../api/apiRouter";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { isEmptyObject } from "../../../../helpers/helper";
import Backdrop from "@mui/material/Backdrop";
import CircularProgress from "@mui/material/CircularProgress";
import { Grid, Typography } from "@mui/material";
import TableView from "../../../../components/tableView";
import { dispatch } from "../../../../store";
import { saveSearchFieldFilter } from "../../../../redux/common";

const Presentations = () => {
  const navigate = useNavigate();
  const token = useSelector((state: any) => state.common.token);
  const [files, setFiles] = useState<Array<any>>([]);
  const [filteredFiles, setFilteredFiles] = useState<Array<any>>([]);

  const searchedText = useSelector((state: any) => state.common.searchedText);
  const columns = [
    {
      id: "0",
      name: "Presentation",
      field: "name",
    },
  ];

  const getAllPresentationFiles = () => {
    getApi("admins/fileTypes/1/files", true, token, {})
      .then((response: any) => {
        if (response.status_code === 200) {
          setFiles(response.data);
          setFilteredFiles(response.data);
        }
      })
      .catch((err: any) => {
        console.log(err);
        if (err.response.status == 401) {
          refreshToken(dispatch, navigate);
        }
      });
  };

  useEffect(() => {
    dispatch(saveSearchFieldFilter({ searchedText: "" }));
    if (!isEmptyObject(token)) {
      getAllPresentationFiles();
    }
  }, []);

  useEffect(() => {
    const filteredFile = files?.filter((val) =>
      val?.name?.toLowerCase()?.includes(searchedText.trim()?.toLowerCase())
    );
    setFilteredFiles(filteredFile);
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
            fontFamily: "Montserrat",
            fontWeight: "600",
          }}
        >
          Presentations List
        </Typography>
        <TableView data={filteredFiles} columns={columns}  getAllFiles={getAllPresentationFiles}/>
      </Grid>
    </Grid>
  );
};
export default Presentations;
