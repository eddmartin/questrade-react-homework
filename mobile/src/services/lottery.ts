import { Lottery } from '../../types/types';
import Constants from 'expo-constants';

const apiUrl = Constants.expoConfig?.extra?.API_URL as string;
console.log('apiUrl', apiUrl);
export async function createNewLottery({
  name,
  prize,
}: {
  name: string;
  prize: string;
}): Promise<Lottery> {

  try {
    const response = await fetch(`${apiUrl}/lotteries`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        type: 'simple',
        name,
        prize,
      }),
    });

    const body = (await response.json()) as Lottery;

    return body;
  } catch (e) {
    console.error(e);

    throw e;
  }
}

export async function getLotteries() {
  try {
    const response = await fetch(`${apiUrl}/lotteries`);

    const body = (await response.json()) as Array<Lottery>;

    return body;
  } catch (e) {
    console.error(e);

    throw e;
  }
}

export async function registerToLottery({
  name,
  lotteryId,
}: {
  name: string;
  lotteryId: string;
}) {
  try {
    const response = await fetch(`${apiUrl}/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, lotteryId }),
    });

    if (!response.ok) {
      throw new Error(response.statusText);
    }
  } catch (e) {
    console.error(e);

    throw e;
  }
}