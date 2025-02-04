import React from "react";
import { View, StyleSheet, Dimensions } from "react-native";

const { width, height } = Dimensions.get('window');
const cardWidth = (6.2 / 6.6) * width;
const topComponentHeight = (height - (10 / 14.5) * height) / 2;

const TopComponent = ({ cardWidth, topComponentHeight }) => {
    return (
        <View style={[styles.topComponent, { width: cardWidth, height: topComponentHeight }]}>
            { }
        </View>
    );
};

const styles = StyleSheet.create({
    topComponent: {
        backgroundColor: '#fff',
        borderRadius: 10,
        borderWidth: 2,
        borderColor: '#000',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 5,
    },
});

export default TopComponent;