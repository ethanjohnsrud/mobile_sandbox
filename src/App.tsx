import React from "react";
import { SafeAreaView, StyleSheet } from "react-native";
import DashboardDisplay from './10-Dashboard/DashboardDisplay';

const App = (): JSX.Element => {
  return (
    <SafeAreaView style={styles.container}>
      <DashboardDisplay />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;