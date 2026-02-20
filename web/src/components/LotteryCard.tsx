import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import type { Lottery } from "../services/lotteryService";

export function LotteryCard({ lottery, isSelected, onSelect }: { lottery: Lottery, isSelected: boolean, onSelect: (id: string) => void }) {
    const handleSelect = () => {
        onSelect(lottery.id!);
    };
    
    return (
        <Card 
            sx={{ width: '100%' }} 
            className={
                `${isSelected ? 'selected-card' : ''} 
                 ${lottery.status !== 'running' ? 'disabled-card' : ''}`
            }
            onClick={handleSelect}>
            <CardContent>
                <Typography variant="h6">{lottery.name}</Typography>
                <Typography variant="body1">{lottery.prize}</Typography>
                <Typography variant="caption">{lottery.id}</Typography> 
            </CardContent>
        </Card>
    );
}