import { useState, useEffect, type ChangeEvent } from 'react';
import { Box, Fab, Typography, Container, Snackbar, Stack, TextField, InputAdornment } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';
import { AddLotteryModal } from './components/AddLotteryModal';
import type{ Lottery } from './services/lotteryService';
import { getLotteries, register } from './services/lotteryService';
import { LotteryCard } from './components/LotteryCard';
import { RegisterModal } from './components/RegisterModal';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');

  const [isLotteryCreatedSnackbarOpen, setIsLotteryCreatedSnackbarOpen] = useState(false);
  const [isRegisterSuccessSnackbarOpen, setIsRegisterSuccessSnackbarOpen] = useState(false);

  const handleAddLotteryClick = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  const handleRegisterClick = () => setIsRegisterModalOpen(true);
  const handleCloseRegisterModal = () => setIsRegisterModalOpen(false);

  const [lotteries, setLotteries] = useState<Lottery[]>([]);

  const filteredLotteries = lotteries.filter(lottery => lottery.name.toLowerCase().includes(searchValue.toLowerCase()));

  async function loadLotteries() {
    console.log('loading lotteries');
    
    const lotteries = await getLotteries();    
    setLotteries(lotteries);
  }; 

  useEffect(() => {
    const asyncLoad = async () => await loadLotteries();

    asyncLoad();
  }, []);  

  const handleLotteryCreated = () => {
    console.log('lottery created');

    setIsLotteryCreatedSnackbarOpen(true);
    loadLotteries();
  };

  const handleCloseRegisterSuccessSnackbar = () => {
    setIsRegisterSuccessSnackbarOpen(false);
  };

  const handleCloseSnackbar = () => {
    setIsLotteryCreatedSnackbarOpen(false);
  };

  const handleRegisterSubmit = async (name: string) => {
    console.log('register submit', name);


    for (const lottery of filteredLotteries) {
      if (lottery.selected) {
        await register(name, lottery.id!);
      }
    }

    setIsRegisterModalOpen(false);
    setIsRegisterSuccessSnackbarOpen(true);
  };

  const handleRegisterSuccess = () => {
    console.log('register success');

    setIsRegisterModalOpen(false);
    setIsRegisterSuccessSnackbarOpen(true);
  };

  function handleSelect(id: string): void {

    const updatedLotteries = filteredLotteries.map(
      (lottery) => {        
        if (lottery.status !== 'running') {
          return { ...lottery, selected: false };
        }

        if (lottery.id === id) {
          return { ...lottery, selected: !lottery.selected };
        }
        
        return lottery;
      });    

    setLotteries(updatedLotteries);
  }

  function handleSearchChange(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement, Element>): void {
    setSearchValue(event.target.value);    
  }
  
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'grey.100', py: 4 }}>
          
      <Container maxWidth="md">
        <Typography variant="h4" component="h1" sx={{ mb: 4 }}>
          BigCorp Lotteries
        </Typography>

        <Container sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', mb: 4 }}>
          <TextField 
            label="Search" 
            placeholder="Search for a lottery"
            onChange={handleSearchChange}
            slotProps={{
              input: {
                endAdornment: 
                  <InputAdornment position="end">
                  <SearchIcon />
                </InputAdornment>,
              },
            }}
          /> 
        </Container>

        { filteredLotteries.length === 0 && searchValue.length == 0 && (
        <Typography color="text.secondary" sx={{ width: '100%', textAlign: 'center' }}>
          No lotteries yet. Click the + button to add one!
        </Typography>
        )}

        { filteredLotteries.length === 0 && searchValue.length > 0 && (
          <Typography color="text.secondary" sx={{ width: '100%', textAlign: 'center' }}>
            No search results for "{searchValue}".
          </Typography>
        )}

        { filteredLotteries.length > 0 && (
          <Stack direction="row" flexWrap="wrap" gap={2}>
            {filteredLotteries.map((lottery) => (
              <Box key={lottery.id} sx={{ width: 250 }}>
                <LotteryCard lottery={lottery} isSelected={lottery.selected ?? false} onSelect={handleSelect} />
              </Box>
            ))}
          </Stack>
        )}
      </Container>

      <Box sx={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          gap: 2,
          position: 'fixed',
          bottom: 24, 
          right: 24,
          }}> 
        <Fab
          color="secondary"
          aria-label="register for lottery"
          variant='extended'
          disabled={!filteredLotteries.some((lottery) => lottery.selected)}
          onClick={handleRegisterClick}
        >
          Register        
        </Fab>      

        <Fab
          color="primary"
          aria-label="add lottery"  
          variant='extended'
          onClick={handleAddLotteryClick}
        >
          <AddIcon />
          Add Lottery
        </Fab>
      </Box>


      <AddLotteryModal open={isModalOpen} onClose={handleCloseModal} onLotteryCreated={handleLotteryCreated} />

      <RegisterModal open={isRegisterModalOpen} onClose={handleCloseRegisterModal} onRegisterSubmit={handleRegisterSubmit} onSuccess={handleRegisterSuccess} />

      <Snackbar open={isLotteryCreatedSnackbarOpen} autoHideDuration={3000} message="Lottery created successfully" onClose={handleCloseSnackbar} />

      <Snackbar open={isRegisterSuccessSnackbarOpen} autoHideDuration={3000} message="Register successful" onClose={handleCloseRegisterSuccessSnackbar} />
    </Box>
  );
}

export default App;
