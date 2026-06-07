"use client";

import { useRef } from "react";
import html2canvas from "html2canvas";
import { Member } from "@/types/member";
import { Box, Button, List, ListItem, Typography } from "@mui/material";
import ScreenshotIcon from "@mui/icons-material/Screenshot";

type Props = {
  resultMember: Member[];
};

export const ResultList = ({ resultMember }: Props) => {
  const captureRef = useRef<HTMLDivElement>(null);

  const onScreenshot = async () => {
    if (!captureRef.current) return;

    const canvas = await html2canvas(captureRef.current);

    const image = canvas.toDataURL("image/png");

    const link = document.createElement("a");
    link.href = image;
    link.download = "result.png";
    link.click();
  };
  return (
    <Box
      ref={captureRef}
      sx={{ p: 2, bgcolor: "#f5f5f5", borderRadius: 1, mt: 2 }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 2,
        }}
      >
        <Typography variant="h6" sx={{ display: "flex", alignItems: "center" }}>
          今回の順番
        </Typography>

        <Button
          variant="contained"
          onClick={onScreenshot}
          disableRipple
          sx={{
            bgcolor: "#030303",
            "&:hover": {
              bgcolor: "#030303",
            },
          }}
        >
          <ScreenshotIcon />
        </Button>
      </Box>

      <List>
        {resultMember.map((member, index) => (
          <ListItem key={member.id}>
            {index + 1}番：{member.name}
          </ListItem>
        ))}
      </List>
    </Box>
  );
};
