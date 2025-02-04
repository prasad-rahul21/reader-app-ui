import React from "react";
import { View, Button, Text, StyleSheet, Dimensions } from "react-native";

// const { height } = Dimensions.get('window');
// const buttonContainerHeight = (height - (10 / 14.5) * height) / 2;
// const cardWidth = (6.2 / 6.6) * width;
// const buttonSize = cardWidth / 4;

const ButtonGroup = ({ cardWidth, buttonContainerHeight }) => {
    const buttonSize = cardWidth / 4;

    return (
        <View style={[styles.buttonContainer, { width: cardWidth, height: buttonContainerHeight }]}>
            <View style={[styles.button, { width: buttonSize, height: buttonSize }]}>
                <Button title="Btn 1" onPress={() => { }} />
            </View>
            <View style={[styles.button, { width: buttonSize, height: buttonSize }]}>
                <Button title="Btn 2" onPress={() => { }} />
            </View>
            <View style={[styles.button, { width: buttonSize, height: buttonSize }]}>
                <Button title="Btn 3" onPress={() => { }} />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 5,
    },
    button: {
        borderWidth: 2,
        borderRadius: 10,
        shadowColor: '#000',
        shadowOpacity: 0.8,
        borderColor: '#000',
        justifyContent: 'center',
        alignItems: 'center',
    },
});

export default ButtonGroup;