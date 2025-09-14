import { Box, Stack, Typography, IconButton, Rating } from '@mui/material';
import ai from '../../assets/bot.png';
import human from '../../assets/person.png';
import ThumbUpAltIcon from '@mui/icons-material/ThumbUpAlt';
import ThumbUpOffAltIcon from '@mui/icons-material/ThumbUpOffAlt';
import ThumbDownAltIcon from '@mui/icons-material/ThumbDownAlt';   
import { useEffect, useState } from 'react';
import { format } from 'date-fns';
import './ChattingCard.css';

export default function ChattingCard({
  details,
  showFeedbackModal,
  updateChat,
  setSelectedChatId,
  readability = false, 
}) {
  const [isRating, setIsRating] = useState(false);
  const [rating, setRating] = useState(0); 

  useEffect(() => {
    if (isRating) {
      updateChat((prev) =>
        prev.map((item) =>
          item.id === details.id ? { ...item, rating: rating || 0 } : item
        )
      );
    }
  }, [rating]);

  return (
    <Stack
      p={{ xs: 1, md: 2 }}
      boxShadow={'0 0 4px rgba(0,0,0,0.1)'}
      borderRadius={1}
      direction={'row'}
      spacing={{ xs: 1, md: 3 }}
      sx={{
        '&:hover .feedback-btns': {
          visibility: 'visible',
          opacity: 1,
        },
        bgcolor: readability ? 'primary.main' : 'primary.light',
      }}
    >
      <Box
        component={'img'}
        src={details.type === 'AI' ? ai : human}
        height={{ xs: 30, md: 68 }}
        width={{ xs: 30, md: 68 }}
        borderRadius={'50%'}
        sx={{ objectFit: 'cover' }}
        flexShrink={0}
      />
      <Box>
        <Typography variant="h6" fontSize={{ xs: 14, md: 16 }}>
          {details.type === 'AI' ? <span>Soul AI</span> : <span>You</span>}
        </Typography>
        <Typography fontSize={{ xs: 12, md: 16 }}>
          <p>{details.text}</p>
        </Typography>

        <Stack direction={'row'} gap={2} alignItems={'center'} mt={1}>
          <Typography fontSize={{ xs: 8, md: 12 }} color={'text.secondary'}>
            {format(details.time, 'hh:mm a')}
          </Typography>

          {details.type === 'AI' && !readability && (
            <Stack
              direction={'row'}
              visibility={{ xs: 'visible', md: 'hidden' }}
              sx={{
                opacity: { xs: 1, md: 0 },
                transition: 'opacity 100ms ease',
              }}
              className="feedback-btns"
            >
              <IconButton
                size="small"
                onClick={() => setIsRating((prev) => !prev)}
                sx={{ '&:hover': { color: 'primary.main' } }}
              >
                {isRating ? (
                  <ThumbUpOffAltIcon fontSize="inherit" />
                ) : (
                  <ThumbUpAltIcon fontSize="inherit" />
                )}
              </IconButton>

              <IconButton
                size="small"
                onClick={() => {
                  setSelectedChatId(details.id);
                  showFeedbackModal();
                }}
              >
                <ThumbDownAltIcon fontSize="inherit" />
              </IconButton>
            </Stack>
          )}
        </Stack>

        {(isRating || details.rating > 0) && details.type === 'AI' && (
          <Box pt={{ xs: 1, md: 2 }}>
            <Typography component="legend" fontSize={{ xs: 10, md: 12 }} mb={0.5}>
              {readability ? 'Rating:' : 'Rate this response:'}
            </Typography>

            <Rating
              name="simple-controlled"
              value={details.rating > 0 ? details.rating : rating}
              onChange={(event, newValue) => setRating(newValue)}
              sx={{ width: 'auto' }}
              readOnly={readability}
            />

            {details.feedback && (
              <Typography pt={1} fontSize={{ xs: 10, md: 16 }}>
                <Box component="span" fontWeight={600}>
                  Feedback:
                </Box>{' '}
                <Box component="span">{details.feedback}</Box>
              </Typography>
            )}
          </Box>
        )}
      </Box>
    </Stack>
  );
}
