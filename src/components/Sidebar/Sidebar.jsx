import { useContext } from "react";
import ThemeContext from '../../theme/ThemeContext';
import { Typography, Box, Stack, Button, useMediaQuery } from "@mui/material";
import './Sidebar.css';
import { Link, useNavigate } from "react-router-dom";
import CloseIcon from "@mui/icons-material/Close";

export default function Sidebar({ chat, setChat, closeMenu }) {
  const { mode, setMode } = useContext(ThemeContext);
  const isMobile = useMediaQuery("(max-width:800px)");
  const navigate = useNavigate();

  const handleMode = () => {
    setMode((prev) => (prev === "light" ? "dark" : "light"));
  };

  const handleNewChat = () => {
    setChat([]);           
    closeMenu && closeMenu();
    navigate("/");         
  };

  return (
    <Box>
      {isMobile && (
        <Button
          endIcon={<CloseIcon />}
          sx={{
            width: 1,
            justifyContent: "flex-end",
            color: mode === "light" ? "primary.dark" : "text.primary",
          }}
          onClick={closeMenu}
        >
          Close
        </Button>
      )}

      <Stack
        onClick={handleNewChat}
        sx={{
          bgcolor: "primary.main",
          "&:hover": {
            bgcolor: "primary.bg",
          },
          cursor: "pointer",
        }}
        direction={"row"}
        spacing={1}
        alignItems={"center"}
        justifyContent={"space-between"}
        py={2}
        px={{ xs: 2, md: 3 }}
      >
        <Stack direction={"row"} gap={1} alignItems={"center"}>
          <Box
            component={"img"}
            height={42}
            width={42}
            borderRadius={2}
            boxShadow={4}
            flexShrink={0}
          />
          <Typography
            variant={"h6"}
            fontSize={{ xs: 16, md: 20 }}
            color={"text.primary"}
          >
            New Chat
          </Typography>
        </Stack>
      </Stack>

      <Box p={{ xs: 2, md: 3 }}>
        <Link to={"/history"} style={{ textDecoration: "none" }}>
          <Button variant="contained" sx={{ width: 1 }} onClick={closeMenu}>
            Past Conversations
          </Button>
        </Link>
      </Box>
    </Box>
  );
}
