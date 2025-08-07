import React, { useState } from "react";
import { View, StyleSheet, Dimensions } from "react-native";
import SwipableCard from "./components/SwipableCard";
import ButtonGroup from "./components/ButtonGroup";
import TopComponent from "./components/TopComponent";
import { useRouter } from "expo-router";
import { articles as articleData, Article } from './data';
import { addSavedArticle } from './state';

const { width, height } = Dimensions.get('window');
const cardWidth = (6.2 / 6.6) * width;
const cardHeight = (9.6 / 14.5) * height;
const topComponentHeight = (height - cardHeight) / 4;
const buttonContainerHeight = (height - cardHeight) / 3;

const App = () => {
    const router = useRouter();
    const [articles, setArticles] = useState(articleData);
    const [currentIndex, setCurrentIndex] = useState(0);

    const swiped = (direction: string, article: Article) => {
        console.log('Swiped: ' + article.title + ' in direction: ' + direction);
        if (direction === 'right') {
            addSavedArticle(article);
        }
        setCurrentIndex((prevIndex) => prevIndex + 1);
    };

    const outOfFrame = (articleTitle: string) => {
        console.log(articleTitle + ' left the screen!');
    };

    const handleCardPress = (articleId) => {
        router.push(`/article/${articleId}`);
    };

    return (
        <View style={styles.container}>
            <TopComponent cardWidth={cardWidth} topComponentHeight={topComponentHeight} />
            {currentIndex < articles.length && (
                <SwipableCard
                    key={articles[currentIndex].id}
                    article={articles[currentIndex]}
                    onSwipe={(dir) => swiped(dir, articles[currentIndex])}
                    onCardLeftScreen={() => outOfFrame(articles[currentIndex].title)}
                    onPress={() => handleCardPress(articles[currentIndex].id)}
                    cardWidth={cardWidth}
                    cardHeight={cardHeight}
                />
            )}
            <ButtonGroup cardWidth={cardWidth} buttonContainerHeight={buttonContainerHeight} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#f0f0f0',
        paddingVertical: 20,
    },
});

export default App;