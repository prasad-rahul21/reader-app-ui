import React from "react";
import { View, Text, StyleSheet } from "react-native";
import TinderCard from "react-tinder-card";

const SwipableCard = ({ article, onSwipe, onCardLeftScreen, cardWidth, cardHeight }) => {
    return (
        <TinderCard
            onSwipe={onSwipe}
            onCardLeftScreen={onCardLeftScreen}
            preventSwipe={['up', 'down']}
        >
            <View style={[styles.card, { width: cardWidth, height: cardHeight }]}>
                <View style={styles.titleContainer}>
                    <Text style={styles.title}>
                        {article.title}
                    </Text>
                </View>
                <View style={styles.descriptionContainer}>
                    <Text style={styles.description}>
                        {article.summary}
                    </Text>
                </View>
            </View>
        </TinderCard>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: "#fff",
        borderRadius: 10,
        borderWidth: 2,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.8,
        shadowRadius: 2,
        elevation: 1,
        margin: 10,
    },
    titleContainer: {
        height: "30%",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f8f8f8",
        borderTopLeftRadius: 10,
        borderTopRightRadius: 10,
    },
    title: {
        fontSize: 20,
        fontWeight: "bold",
    },
    descriptionContainer: {
        height: "60%",
        justifyContent: "center",
        alignItems: "center",
        padding: 10,
    },
    description: {
        fontSize: 16,
    },
});

export default SwipableCard;