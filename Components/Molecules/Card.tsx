import { View, StyleSheet } from "react-native";
import { ReactNode } from "react";

type CardProps = {
  children: ReactNode;
};

const Card: React.FC<CardProps> = ({ children }) => {
  return (
    <View style={styles.card} className="bg-red-400">
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    width: "100%",
    minHeight: 100,
    marginTop: 50,
    borderRadius: 10,
    padding: 16,
    elevation: 10, //Sombra para android
    borderColor: "#181818", // borde
    borderWidth: 1,
  },
});

export default Card;
