import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import TinderCard from "react-tinder-card";

const SwipableCard = ({ article, onSwipe, onCardLeftScreen, onPress, cardWidth, cardHeight }) => {
    return (
        <TinderCard
            onSwipe={onSwipe}
            onCardLeftScreen={onCardLeftScreen}
            preventSwipe={['up', 'down']}
        >
            <TouchableOpacity onPress={onPress} activeOpacity={0.9}>
                <View style={[styles.card, { width: cardWidth, height: cardHeight }]}>
                    {article.image && (
                        <Image source={{ uri: article.image }} style={styles.image} />
                    )}
                    <View style={styles.textContainer}>
                        <Text style={styles.title}>
                            {article.title}
                        </Text>
                        <Text style={styles.description} numberOfLines={2}>
                            {article.summary}
                        </Text>
                    </View>
                </View>
            </TouchableOpacity>
        </TinderCard>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: "#fff",
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#ddd',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 3,
        margin: 10,
        overflow: 'hidden', // Ensures the image respects the border radius
    },
    image: {
        width: '100%',
        height: '60%',
    },
    textContainer: {
        padding: 15,
        height: '40%',
    },
    title: {
        fontSize: 20,
        fontWeight: "bold",
        marginBottom: 5,
    },
    description: {
        fontSize: 16,
        color: '#555',
    },
});

export default SwipableCard;