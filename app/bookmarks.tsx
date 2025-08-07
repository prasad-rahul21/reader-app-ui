import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import { Article } from './data';
import { savedArticles as globalSavedArticles } from './state';

const BookmarksScreen = () => {
    const router = useRouter();
    const [savedArticles, setSavedArticles] = useState(globalSavedArticles);

    useFocusEffect(
        useCallback(() => {
            setSavedArticles([...globalSavedArticles]);
        }, [])
    );

    const renderItem = ({ item }: { item: Article }) => (
        <TouchableOpacity onPress={() => router.push(`/article/${item.id}`)}>
            <View style={styles.itemContainer}>
                <Text style={styles.itemTitle}>{item.title}</Text>
                <Text style={styles.itemSummary} numberOfLines={2}>{item.summary}</Text>
            </View>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <Text style={styles.header}>Saved Articles</Text>
            {savedArticles.length > 0 ? (
                <FlatList
                    data={savedArticles}
                    renderItem={renderItem}
                    keyExtractor={(item) => item.id}
                />
            ) : (
                <Text style={styles.emptyMessage}>You haven't saved any articles yet.</Text>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        padding: 20,
    },
    header: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 20,
    },
    itemContainer: {
        padding: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    itemTitle: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    itemSummary: {
        fontSize: 14,
        color: '#666',
        marginTop: 5,
    },
    emptyMessage: {
        fontSize: 16,
        textAlign: 'center',
        marginTop: 50,
    },
});

export default BookmarksScreen;
