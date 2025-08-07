import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { articles } from '../data';

const ArticleDetailScreen = () => {
    const { id } = useLocalSearchParams();
    const article = articles.find(a => a.id === id);

    if (!article) {
        return (
            <View style={styles.container}>
                <Text style={styles.title}>Article not found</Text>
            </View>
        );
    }

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.title}>{article.title}</Text>
            <Text style={styles.content}>{article.content}</Text>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#fff',
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 20,
    },
    content: {
        fontSize: 18,
        lineHeight: 26,
    },
});

export default ArticleDetailScreen;
