import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from "react-native";
import { useNavigation } from "@react-navigation/native";

const { width, height } = Dimensions.get('window');
const cardWidth = (6.2 / 6.6) * width;
const topComponentHeight = (height - (10 / 14.5) * height) / 2;

const TopComponent = ({ cardWidth, topComponentHeight, title }) => {
    const navigation = useNavigation();

    return (
        <TouchableOpacity
            style={[styles.topComponent, { width: cardWidth, height: topComponentHeight }]}
            onPress={() => navigation.navigate('UserPreference')}
        >
            <Text>{title}</Text>
        </TouchableOpacity>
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