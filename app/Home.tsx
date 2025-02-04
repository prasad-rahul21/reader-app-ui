import React, { useState } from "react";
import { View, StyleSheet, Dimensions } from "react-native";
import SwipableCard from "./components/SwipableCard";
import ButtonGroup from "./components/ButtonGroup";
import TopComponent from "./components/TopComponent";

const { width, height } = Dimensions.get('window');
const cardWidth = (6.2 / 6.6) * width;
const cardHeight = (9.6 / 14.5) * height;
const topComponentHeight = (height - cardHeight) / 4;
const buttonContainerHeight = (height - cardHeight) / 3;

const Home = () => {
    const [articles, setArticles] = useState([
        { title: 'Article 1', summary: 'Summary of Article 1' },
        { title: 'Article 2', summary: 'Summary of Article 2' },
        { title: 'Article 3', summary: 'Summary of Article 3' },
        { title: 'Article 4', summary: 'Summary of Article 4' },
        { title: 'Article 5', summary: 'Summary of Article 5' },
    ]);

    const [currentIndex, setCurrentIndex] = useState(0);

    const swiped = (direction, articleTitle) => {
        console.log('Swiped: ' + articleTitle + ' in direction: ' + direction);
        setCurrentIndex((prevIndex) => prevIndex + 1);
    };

    const outOfFrame = (articleTitle) => {
        console.log(articleTitle + ' left the screen!');
    };

    return (
        <View style={styles.container}>
            <TopComponent cardWidth={cardWidth} topComponentHeight={topComponentHeight} title="User Preference" />
            {currentIndex < articles.length && (
                <SwipableCard
                    key={articles[currentIndex].title}
                    article={articles[currentIndex]}
                    onSwipe={(dir) => swiped(dir, articles[currentIndex].title)}
                    onCardLeftScreen={() => outOfFrame(articles[currentIndex].title)}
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

export default Home;