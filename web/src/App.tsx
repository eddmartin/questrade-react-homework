import { useState } from 'react';
import { Box, Fab, Typography, Container } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { AddLotteryModal } from './components/AddLotteryModal';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'grey.100', py: 4 }}>
      <Container maxWidth="md">
        <Typography variant="h4" component="h1" sx={{ mb: 4 }}>
          BigCorp Lotteries
        </Typography>

        <Typography color="text.secondary">
          No lotteries yet. Click the + button to add one!
        </Typography>
      </Container>

      {/* FAB Button */}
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

      {/* Add Lottery Modal */}
      <AddLotteryModal open={isModalOpen} onClose={handleCloseModal} />
    </Box>
  );
}

export default App;
