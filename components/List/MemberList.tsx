"use client";

import { useEffect, useState } from "react";
import {
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Typography,
  CircularProgress,
  Collapse,
  ToggleButtonGroup,
  ToggleButton,
} from "@mui/material";

import { ExpandLess, ExpandMore } from "@mui/icons-material";
import { useMembers } from "@/hooks/useMembers";
import { Member } from "@/types/member";

type Props = {
  onAttendance: (members: Member[]) => void;
};

export const MemberList = ({ onAttendance }: Props) => {
  const { members, loading, error } = useMembers();

  const [open, setOpen] = useState(false);

  const handleClick = () => {
    setOpen((prev) => !prev);
  };

  const [attendance, setAttendance] = useState<
    Record<string, "present" | "absent">
  >({});

  useEffect(() => {
    const presentMembers = members.filter(
      (member) => attendance[member.id] !== "absent",
    );

    onAttendance(presentMembers);
  }, [attendance, members, onAttendance]);

  return (
    <Box>
      <List>
        <ListItemButton
          onClick={handleClick}
          disableRipple
          sx={{
            bgcolor: "#65b9c6",
            borderRadius: 1,
            "&:hover": {
              bgcolor: "#65b9c6",
            },
          }}
        >
          <ListItemText primary="名簿" sx={{ color: "#ffffff" }} />

          {open ? (
            <ExpandLess sx={{ color: "#ffffff" }} />
          ) : (
            <ExpandMore sx={{ color: "#ffffff" }} />
          )}
        </ListItemButton>

        <Collapse in={open} timeout="auto" unmountOnExit>
          {loading && (
            <Box sx={{ pl: 4, py: 1 }}>
              <CircularProgress size={24} />
            </Box>
          )}

          {error && (
            <Typography color="error" sx={{ pl: 4 }}>
              {error}
            </Typography>
          )}

          {!loading && !error && (
            <List disablePadding>
              {members.map((member) => (
                <ListItem
                  key={member.id}
                  sx={{
                    pl: 4,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  {member.name}

                  <ToggleButtonGroup
                    exclusive
                    size="small"
                    value={attendance[member.id] ?? "present"}
                    onChange={(_, value) => {
                      setAttendance((prev) => ({
                        ...prev,
                        [member.id]: value,
                      }));
                    }}
                  >
                    <ToggleButton
                      value="present"
                      disableRipple
                      sx={{
                        "&.Mui-selected": {
                          bgcolor: "#78816d",
                          color: "white",
                          "&:hover": {
                            bgcolor: "#78816d",
                          },
                        },
                      }}
                    >
                      出席
                    </ToggleButton>

                    <ToggleButton
                      value="absent"
                      disableRipple
                      sx={{
                        "&.Mui-selected": {
                          bgcolor: "#e54d4d",
                          color: "white",
                          "&:hover": {
                            bgcolor: "#e54d4d",
                          },
                        },
                      }}
                    >
                      欠席
                    </ToggleButton>
                  </ToggleButtonGroup>
                </ListItem>
              ))}
            </List>
          )}
        </Collapse>
      </List>
    </Box>
  );
};
