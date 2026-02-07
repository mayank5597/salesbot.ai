import { Card, Stack, Typography } from "@mui/material";
import React from "react";

const ContentCard = ({
  title,
  detail,
  item,
  cardStyle,
  onItemClick = (value: any) => {},
}: any) => {
  return (
    <Card
      style={{
        height: "8rem",
        padding: "1rem",
        borderRadius: "10px",
        cursor: "pointer",
        width: "100%",
        ...cardStyle,
      }}
      onClick={() => onItemClick(item)}
    >
      <Stack justifyContent={"space-between"} height={"100%"}>
        <Typography variant={"h6"} color={"#673ab7"}>
          {title}
        </Typography>
        <Typography variant={"h6"}>{detail}</Typography>
      </Stack>
    </Card>
  );
};

export default ContentCard;
