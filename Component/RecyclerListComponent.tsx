import React, {useMemo} from "react";
import {View, Text, StyleSheet, useWindowDimensions} from "react-native";
import {RecyclerListView, DataProvider, LayoutProvider} from "recyclerlistview";

const rawData = [
  {type: "HEADER", title: "My Task List"},
  ...Array.from({length: 100}, (_, i) => ({
    type: "ITEM",
    title: `Task ${i + 1}`,
  })),
  {type: "FOOTER", title: "End of List"},
];

export default function RecyclerListComponent() {
  const {width} = useWindowDimensions();

  const dataProvider = useMemo(() => {
    return new DataProvider((r1, r2) => r1 !== r2).cloneWithRows(rawData);
  }, []);

  const layoutProvider = useMemo(() => {
    return new LayoutProvider(
      index => rawData[index].type,
      (type, dim) => {
        dim.width = width;
        switch (type) {
          case "HEADER":
            dim.height = 60;
            break;
          case "FOOTER":
            dim.height = 40;
            break;
          default:
            dim.height = 50;
        }
      },
    );
  }, [width]); // recreate layoutProvider if width changes

  const rowRenderer = (type, item) => {
    switch (type) {
      case "HEADER":
        return (
          <View style={[styles.row, styles.header]}>
            <Text style={styles.headerText}>{item.title}</Text>
          </View>
        );
      case "FOOTER":
        return (
          <View style={[styles.row, styles.footer]}>
            <Text style={styles.footerText}>{item.title}</Text>
          </View>
        );
      default:
        return (
          <View style={styles.row}>
            <Text>{item.title}</Text>
          </View>
        );
    }
  };

  return (
    <View style={{flex: 1}}>
      <RecyclerListView
        layoutProvider={layoutProvider}
        dataProvider={dataProvider}
        rowRenderer={rowRenderer}
        key={width}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    justifyContent: "center",
    alignItems: "center",
    borderBottomWidth: 1,
    borderColor: "#ccc",
    backgroundColor: "green",
    padding: 10,
    borderRadius: 10,
  },
  header: {
    backgroundColor: "#f0f8ff",
  },
  headerText: {
    fontSize: 20,
    fontWeight: "bold",
  },
  footer: {
    backgroundColor: "#e0e0e0",
  },
  footerText: {
    fontSize: 16,
    fontStyle: "italic",
  },
});
