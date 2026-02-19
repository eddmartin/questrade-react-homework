import { useState, useEffect } from 'react';
import { Box, Fab, Typography, Container, Snackbar, Stack } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { AddLotteryModal } from './components/AddLotteryModal';
import type{ Lottery } from './services/lotteryService';
import { getLotteries } from './services/lotteryService';
import { LotteryCard } from './components/LotteryCard';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSnackbarOpen, setIsSnackbarOpen] = useState(false);
  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  const [lotteries, setLotteries] = useState<Lottery[]>([]);

  useEffect(() => {
    loadLotteries();
  }, []);

  const loadLotteries = async () => {
    console.log('loading lotteries');
    
    const lotteries = await getLotteries();    
    setLotteries(lotteries);
  };

  const handleLotteryCreated = () => {
    console.log('lottery created');

    setIsSnackbarOpen(true);
    loadLotteries();
  };

  const handleCloseSnackbar = () => {
    setIsSnackbarOpen(false);
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'grey.100', py: 4 }}>
      <Container maxWidth="md">
        <Typography variant="h4" component="h1" sx={{ mb: 4 }}>
          BigCorp Lotteries
        </Typography>

        { lotteries.length === 0 && (
        <Typography color="text.secondary">
          No lotteries yet. Click the + button to add one!
        </Typography>
        )}

        { lotteries.length > 0 && (
          <Stack direction="row" flexWrap="wrap" gap={2}>
            {lotteries.map((lottery) => (
              <Box key={lottery.id} sx={{ width: 250 }}>
                <LotteryCard lottery={lottery} />
              </Box>
            ))}
          </Stack>
        )}
      </Container>

      <Fab
        color="primary"
        aria-label="add lottery"
        onClick={handleOpenModal}
        sx={{
          position: 'fixed',
          bottom: 24,
          right: 24,
        }}
      >
        <AddIcon />
      </Fab>

      <AddLotteryModal open={isModalOpen} onClose={handleCloseModal} onLotteryCreated={handleLotteryCreated} />

      <Snackbar open={isSnackbarOpen} autoHideDuration={3000} message="Lottery created successfully" onClose={handleCloseSnackbar} />
    </Box>
  );
}

export default App;
