import { Pressable, Text, StyleSheet } from "react-native";

export default function Fab({ onPress }: { onPress: () => void }) {
    return (
        <Pressable 
        onPress={onPress}
        style={({ pressed }) => [
          {
          ...styles.button,
          backgroundColor: pressed ? '#C94A65' : '#FF5C7E'
        }]
      }
      >
        <Text style={{ color: 'white', fontSize: 30, fontWeight: 'bold' }}>+</Text>
      </Pressable>
    );
}

const styles = StyleSheet.create({
  button: {
    padding: 10,
    borderRadius: 50,
    width: 60,
    height: 60,
    alignItems: 'center',
    right: '5%',
    bottom: '5%',
    position: 'absolute'
  }
});