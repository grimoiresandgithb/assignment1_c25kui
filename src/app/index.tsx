import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import clockIcon from "../../assets/clock.png";
import runningImage from "../../assets/running.jpg";

type dayItem = {
  label: string;
  done: boolean;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: "#f5f5f5",
  },
  titleContainer: {
    backgroundColor: "#1d1e22",
    alignItems: "center",
  },
  title: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#ee4b5e",
    padding: 5,
  },
  descriptionContainer: {
    backgroundColor: "#282b30",
  },
  duration: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 5,
    color: "#f6f7f8",
    textAlign: "left",
  },
  description: {
    fontSize: 12,
    lineHeight: 20,
    marginBottom: 24,
    color: "#f6f7f8",
    textAlign: "left",
    flexShrink: 1,
    padding: 5,
  },
  row: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  textColumn: {
    flex: 1,
    flexShrink: 1,
  },
  smallImage: {
    width: 30,
    height: 30,
    marginTop: 45,
    marginLeft: 5,
  },
  startButton: {
    backgroundColor: "#ee4b5e",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  startButtonText: {
    color: "#f6f7f8",
    fontSize: 20,
    fontWeight: "bold",
  },
  image: {
    width: "100%",
    height: 500,
  },
  list: {
    flex: 1,
  },
  listItem: {
    backgroundColor: "white",
    padding: 18,
    borderRadius: 10,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  listText: {
    fontSize: 16,
  },
  doneText: {
    textDecorationLine: "line-through",
    color: "gray",
  },
  checkmark: {
    fontSize: 20,
    color: "green",
    fontWeight: "bold",
  },
});

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.titleContainer}>
        <Text style={styles.title}>C25K</Text>
      </View>

      <View style={styles.descriptionContainer}>
        <View style={styles.row}>
          <Image source={clockIcon} style={styles.smallImage} />

          <View style={styles.textColumn}>
            <Text style={styles.duration}>DURATION: 31 MINUTES 30 SECONDS</Text>

            <Text style={styles.description}>
              Brisk 5 minute warm up walk, then: Jog for 3 minutes; Walk 90
              secs; Jog 5 minutes; Walk 2.5 mins; Jog 3 mins; Walk 90 secs; Jog
              5 mins.
            </Text>
          </View>
        </View>
      </View>

      <Image source={runningImage} style={styles.image} />

      <TouchableOpacity style={styles.startButton}>
        <Text style={styles.startButtonText}>START</Text>
      </TouchableOpacity>
    </View>
  );
}
