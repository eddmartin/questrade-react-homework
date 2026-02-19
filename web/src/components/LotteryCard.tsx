import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import type { Lottery } from "../services/lotteryService";

export function LotteryCard({ lottery }: { lottery: Lottery }) {
    return (
        <Card sx={{ width: '100%' }}>
            <CardContent>
                <Typography variant="h6">{lottery.name}</Typography>
                <Typography variant="body1">{lottery.prize}</Typography>
                <Typography variant="caption">{lottery.id}</Typography> 
            </CardContent>
        </Card>
    );
}