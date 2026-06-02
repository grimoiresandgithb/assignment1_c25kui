import { StatusBar } from "expo-status-bar";
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import clockIcon from "../../assets/clock.png";
import menuIcon from "../../assets/menu.jpg";
import musicIcon from "../../assets/music.png";
import runningImage from "../../assets/running.jpg";

type dayItem = {
  label: string;
  done: boolean;
};

const highlightedLabel = "WEEK 1 DAY 3";

export default function App() {
  const days: dayItem[] = [
    { label: "WEEK 1 DAY 1", done: true },
    { label: "WEEK 1 DAY 2", done: true },
    { label: "WEEK 1 DAY 3", done: false },
    { label: "WEEK 2 DAY 1", done: false },
    { label: "WEEK 2 DAY 2", done: false },
    { label: "WEEK 2 DAY 3", done: false },
    { label: "WEEK 3 DAY 1", done: false },
    { label: "WEEK 3 DAY 2", done: false },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style={"light"} />

      <ScrollView style={styles.container}>
        <View style={styles.titleContainer}>
          <Image source={menuIcon} style={styles.titleIcon} />
          <Text style={styles.title}>C25K</Text>
          <Image source={musicIcon} style={styles.titleIcon} />
        </View>

        <View style={styles.descriptionContainer}>
          <View style={styles.row}>
            <Image source={clockIcon} style={styles.smallImage} />

            <View style={styles.textColumn}>
              <Text style={styles.duration}>DURATION: 30 MINUTES</Text>

              <Text style={styles.description}>
                Brisk 5 minute warm up walk. Then alternate 60 seconds of
                jogging and 90 seconds of walking for a total of 20 minutes.
              </Text>
            </View>
          </View>
        </View>

        <Image source={runningImage} style={styles.image} />

        <TouchableOpacity style={styles.startButton}>
          <Text style={styles.startButtonText}>START</Text>
        </TouchableOpacity>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.dayBar}
        >
          {days.map((item, index) => (
            <View key={index} style={{ flexDirection: "row" }}>
              <View style={styles.dayCard}>
                <Text style={styles.dayCardText}>{item.label}</Text>

                {item.done && (
                  <View style={styles.checkContainer}>
                    <Text style={styles.checkmark}>✓</Text>
                  </View>
                )}

                {item.label === highlightedLabel && (
                  <View style={styles.triangle} />
                )}
              </View>

              {index !== days.length - 1 && <View style={styles.dayDivider} />}
            </View>
          ))}
        </ScrollView>

        <TouchableOpacity
          style={styles.alertButton}
          onPress={() => Alert.alert("Alert Button pressed")}
        >
          <Text style={styles.alertButtonText}>Alert</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  titleContainer: {
    backgroundColor: "#1d1e22",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
  },
  titleIcon: {
    width: 30,
    height: 30,
    marginHorizontal: 8,
  },
  title: {
    fontSize: 30,
    color: "#ee4b5e",
    padding: 10,
  },
  descriptionContainer: {
    backgroundColor: "#282b30",
    paddingLeft: 5,
  },
  duration: {
    paddingTop: 2,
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
    marginRight: 10,
  },
  startButton: {
    backgroundColor: "#ee4b5e",
    paddingVertical: 16,
    alignItems: "center",
  },
  startButtonText: {
    color: "#f6f7f8",
    fontSize: 30,
  },
  image: {
    width: "100%",
    height: 500,
  },
  dayBar: {
    height: 90,
    backgroundColor: "#282b30",
    borderBottomColor: "#ee4b5e",
    borderBottomWidth: 4,
  },
  dayCard: {
    backgroundColor: "#282b30",
    alignItems: "center",
    justifyContent: "flex-start",
    width: 65,
    height: "100%",
  },
  dayCardText: {
    color: "#f5f5f5",
    fontSize: 10,
    textAlign: "center",
    paddingTop: 15,
    paddingRight: 2,
    paddingLeft: 2,
  },
  checkContainer: {
    marginTop: 6,
    width: 20,
    height: 20,
    backgroundColor: "#ee4b5e",
    borderRadius: 4,
    alignItems: "center",
    justifyContent: "center",
  },
  checkmark: {
    color: "white",
    fontWeight: "bold",
    fontSize: 14,
    paddingBottom: 2,
  },
  content: {
    padding: 24,
  },
  dayDivider: {
    width: 2,
    height: "100%",
    backgroundColor: "#f6f7f8",
    marginHorizontal: 4,
  },
  triangle: {
    position: "absolute",
    bottom: -1,
    width: 0,
    height: 0,
    borderLeftWidth: 12,
    borderRightWidth: 12,
    borderBottomWidth: 12,
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
    borderBottomColor: "#ee4b5e", // pink
    alignSelf: "center",
  },
  alertButton: {
    backgroundColor: "#ee4b5e",
    paddingVertical: 16,
    marginTop: 20,
    marginBottom: 40,
    alignItems: "center",
  },
  alertButtonText: {
    color: "#f6f7f8",
    fontSize: 20,
  },
});
