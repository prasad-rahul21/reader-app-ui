import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Button, StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker';

const UserPreference = ({ navigation }) => {
    const [readingTime, setReadingTime] = useState("5");
    const [selectedInterests, setSelectedInterests] = useState([]);

    const interests = [
        "Interest 1", "Interest 2", "Interest 3", "Interest 4", "Interest 5",
        "Interest 6", "Interest 7", "Interest 8", "Interest 9", "Interest 10"
    ];

    const toggleInterest = (interest) => {
        setSelectedInterests((prev) => {
            if (prev.includes(interest)) {
                return prev.filter((i) => i !== interest);
            } else if (prev.length < 5) {
                return [...prev, interest];
            }
            return prev;
        });
    };

    return (
        <View style={styles.container}>
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Total Reading Time</Text>
                <Picker
                    selectedValue={readingTime}
                    style={styles.picker}
                    onValueChange={(itemValue) => setReadingTime(itemValue)}
                >
                    <Picker.Item label="5 minutes" value="5" />
                    <Picker.Item label="7 minutes" value="7" />
                    <Picker.Item label="9 minutes" value="9" />
                    <Picker.Item label="11 minutes" value="11" />
                    <Picker.Item label="13 minutes" value="13" />
                    <Picker.Item label="15 minutes" value="15" />
                </Picker>
            </View>
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>User Interests</Text>
                {interests.map((interest) => (
                    <TouchableOpacity
                        key={interest}
                        style={[
                            styles.interestButton,
                            selectedInterests.includes(interest) && styles.selectedInterestButton,
                        ]}
                        onPress={() => toggleInterest(interest)}
                    >
                        <Text>{interest}</Text>
                    </TouchableOpacity>
                ))}
            </View>
            <Button title="Let's Jump and Read" onPress={() => navigation.navigate('Home')} />
        </View>
    );
};

// Styles
const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
    },
    section: {
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: 18,
        marginBottom: 10,
    },
    picker: {
        height: 50,
        width: '100%',
    },
    interestButton: {
        padding: 10,
        borderWidth: 1,
        borderColor: '#000',
        borderRadius: 5,
        marginBottom: 5,
    },
    selectedInterestButton: {
        backgroundColor: '#ddd',
    },
});

export default UserPreference;
