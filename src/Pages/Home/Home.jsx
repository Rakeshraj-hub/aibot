import { Box, Stack } from "@mui/material";
import InitialChat from '../../components/InitialChat/InitialChat';

import ChatInput from "../../components/ChatInput/ChatInput";
import ChattingCard from "../../components/ChattingCard/ChattingCard";
import FeedbackModal from "../../components/FeedbackModal/FeedbackModal";
import { useEffect, useRef, useState, useContext } from "react";
import Navbar from "../../components/Navbar/Navbar";
import data from "../../aiData/sampleData.json";
import ThemeContext from '../../theme/ThemeContext';

export default function Home() {
  const [showModal, setShowModal] = useState(false);
  const [chats, setChats] = useState([]);
  const [selectedChatId, setSelectedChatId] = useState(null);
  const [chatId, setChatId] = useState(1);
  const { mode } = useContext(ThemeContext);
  const listRef = useRef(null);

  
  const generateResponse = (input) => {
    const response = data.find(
      (item) => input.toLowerCase() === item.question.toLowerCase()
    );
    let answer = "Sorry, Did not understand your query!";
    if (response) answer = response.response;

    setChats((prev) => [
      ...prev,
      {
        type: "Human",
        text: input,
        time: new Date(),
        id: chatId,
      },
      {
        type: "AI",
        text: answer,
        time: new Date(),
        id: chatId + 1,
      },
    ]);

    setChatId((prev) => prev + 2);
  };

  
  useEffect(() => {
    listRef.current?.lastElementChild?.scrollIntoView({
      behavior: "smooth",
    });
  }, [chats]);

  return (
    <Stack
      height={"100vh"}
      justifyContent={"space-between"}
      sx={{
        "@media (max-width:767px)": {
          background:
            mode === "light"
              ? "linear-gradient( #F9FAFA 60%, #EDE4FF)"
              : "",
        },
      }}
    >
      <Navbar />

      {chats.length === 0 && <InitialChat generateResponse={generateResponse} />}

      {chats.length > 0 && (
        <Stack
          height={1}
          flexGrow={0}
          p={{ xs: 2, md: 3 }}
          spacing={{ xs: 2, md: 3 }}
          overflow={"auto"}
          sx={{
            "&::-webkit-scrollbar": {
              width: "10px",
            },
            "&::-webkit-scrollbar-track": {
              boxShadow: "inset 0 0 8px rgba(0,0,0,0.1)",
              borderRadius: "8px",
            },
            "&::-webkit-scrollbar-thumb": {
              backgroundColor: "rgba(151, 133, 186,0.4)",
              borderRadius: "8px",
            },
          }}
          ref={listRef}
        >
          {chats.map((item, index) => (
            <ChattingCard
              details={item}
              key={index}
              updateChat={setChats}
              setSelectedChatId={setSelectedChatId}
              showFeedbackModal={() => setShowModal(true)}
            />
          ))}
        </Stack>
      )}

      <ChatInput
        generateResponse={generateResponse}
        chat={chats}
        clearChat={() => setChats([])}
      />

      <FeedbackModal
        open={showModal}
        updateChat={setChats}
        chatId={selectedChatId}
        handleClose={() => setShowModal(false)}
      />
    </Stack>
  );
}
