import React, { useEffect, useState } from "react";
import TableView from "../../../../components/tableView";
import { useLocation } from "react-router";
import { getApi } from "../../../../api/apiRouter";
import { useSelector } from "react-redux";

const FilesByFolder = () => {
  const columns = [
    {
      id: "0",
      name: "Name",
      field: "name",
    },
    {
      id: "01",
      name: "Size",
      field: "size",
    },
    {
      id: "02",
      name: "Last Updated",
      field: "updatedAt",
    },
    {
      id: "03",
      name: "Type",
      field: "documentFile",
    },
  ];

  const location = useLocation();
  const token = useSelector((state: any) => state.common.token);
  const [files, setFiles] = useState<Array<any>>([]);
  useEffect(() => {
    getFilesByFoler();
  }, []);
  const getFilesByFoler = () => {
    const folder = JSON.parse(location.state);

    getApi("admins/folders/" + folder.id, true, token, {})
      .then((response: any) => {
        if (response.status_code == 200) {
          setFiles(response.data);
        }
      })
      .catch((err: any) => {
        console.log(err);
      });
  };
  return <TableView columns={columns} data={files} />;
};
export default FilesByFolder;
