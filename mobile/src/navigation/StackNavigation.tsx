
import { NavigationProp, useNavigation } from "@react-navigation/native";

export type RootStackParamList = {
    Home: undefined;
    AddLottery: undefined;
  };

export function useStackNavigation() {
    const navigation = useNavigation<NavigationProp<RootStackParamList>>();
    return navigation;
}