import { View, Text, Button, StyleSheet, FlatList } from "react-native";
import Fab from "./components/Fab";
import { useStackNavigation } from "../../navigation/StackNavigation";
import { Image } from "react-native";
import { getLotteries } from "../../services/lottery";
import { useState, useEffect } from "react";
import { Lottery } from "../../../types/types";

export default function Home() {
    const navigation = useStackNavigation();
    const [lotteries, setLotteries] = useState<Lottery[]>([]);
    const handleAddLottery = () => {
        console.log('Add Lottery');
        navigation.navigate('AddLottery');  
    };

    async function loadLotteries() {
        const lotteries = await getLotteries();
       
        setLotteries(lotteries as Lottery[]);
    }

    useEffect(() => {
        loadLotteries();
    }, []);

    return (
        <View style={styles.container} >


            <FlatList 
                ListHeaderComponent={
                    <View style={styles.header} >
                        <Text style={styles.title}>Lotteries</Text>
                        <Image source={require('../../../assets/dice.png')} style={styles.image} />
                    </View>
                }
                style={styles.cardList} data={lotteries} renderItem={({ item }: { item: Lottery }) => 
                <View style={styles.cardContainer}>
                    <Text style={styles.cardTitle}>{item.name}</Text>
                    <Text style={styles.cardPrize}>{item.prize}</Text>
                    <Text style={styles.cardId}>{item.id}</Text>
                </View>
            } keyExtractor={(item) => item.id} />
            <Fab onPress={handleAddLottery} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'column',
        backgroundColor: 'white',
        height: 40,
        width: '100%'
    },
    header: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        height: 90,
        top: 10,
        left: 10,
        width: '100%',
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        color: 'black'
    },
    image: {
        width: 100,
        height: 100

    },
    cardList: {
        width: '100%'
    },
    cardContainer: {
        flexDirection: 'column',
        alignItems: 'flex-start',
        justifyContent: 'center',
        height: 120,
        gap: 10,
        backgroundColor: 'white',
        borderRadius: 10,
        padding: 20,
        margin: 10,
        borderWidth: 1,
        borderColor: 'black'
    },
    cardTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: 'black',
        textAlign: 'left'
    },
    cardPrize: {
        fontSize: 16,
        color: 'black'
    },
    cardId: {
        fontSize: 12,
        color: 'black'
    }
});