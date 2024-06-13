import React from "react";
import Button from "@mui/material/Button";

const CustomButton = ({ href, icon, text }) => {
  return (
    <Button
      component="a"
      color="primary"
      href={href}
      size="small"
      variant="text"
      sx={{
        fontWeight: "medium",
        textTransform: "uppercase",
        mr: 2,

        "& svg": {
          mr: 0.5,
        },
      }}
    >
      {icon} {text}
    </Button>
  );
};

export default CustomButton;
