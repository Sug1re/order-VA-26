"use client";

import { useRef } from "react";
import html2canvas from "html2canvas";
import { Member } from "@/types/member";
import { Box, Button, List, ListItem, Typography } from "@mui/material";
import IosShareIcon from "@mui/icons-material/IosShare";

type Props = {
  resultMember: Member[];
};

export const ResultList = ({ resultMember }: Props) => {
  const captureRef = useRef<HTMLDivElement>(null);

  const onShare = async () => {
    if (!captureRef.current) return;

    try {
      const canvas = await html2canvas(captureRef.current);

      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, "image/png"),
      );

      if (!blob) return;

      const file = new File([blob], "VA-26の順番.png", {
        type: "image/png",
      });

      if (navigator.share && navigator.canShare?.({ files: [file] })) {
        await navigator.share({
          title: "VA-26の順番",
          text: "今回の順番です",
          files: [file],
        });
      } else {
        alert("この端末では共有機能に対応していません。");
      }
    } catch (error) {
      console.error("共有に失敗しました", error);
    }
  };

  return (
    <Box
      ref={captureRef}
      sx={{
        p: 2,
        bgcolor: "#f5f5f5",
        borderRadius: 1,
        mt: 2,
      }}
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
          onClick={onShare}
          disableRipple
          sx={{
            bgcolor: "#030303",
            "&:hover": {
              bgcolor: "#030303",
            },
          }}
        >
          <IosShareIcon />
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
