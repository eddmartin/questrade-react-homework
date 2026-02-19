const apiUrl = import.meta.env.VITE_API_URL;

export const createLottery = async (lottery: Lottery) => {
  const response = await fetch(`${apiUrl}/lotteries`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(lottery),
  });

  if (!response.ok) {
    throw new Error('Failed to create lottery');
  }

  return response.json();
};

export const getLotteries = async (): Promise<Lottery[]> => {
  const response = await fetch(`${apiUrl}/lotteries`, {
    method: 'GET',
  });
  return response.json();
};

export const register = async (name: string, lotteryId: string) => {
  await fetch(`${apiUrl}/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ name, lotteryId }),
  });
};

export interface Lottery {
  name: string;
  prize: string;
  type: 'simple';
  id?: string;
  selected?: boolean;
  status?: 'running' | 'finished';
}