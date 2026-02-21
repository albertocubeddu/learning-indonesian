import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Category } from '../types';

type Props = {
    category: Category;
    cardCount: number;
    onPress: () => void;
};

export const CategoryCard = ({ category, cardCount, onPress }: Props) => {
    return (
        <TouchableOpacity
            style={styles.container}
            onPress={onPress}
            activeOpacity={0.9}
        >
            <LinearGradient
                colors={category.colors}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.gradient}
            >
                <Text style={styles.icon}>{category.icon}</Text>
                <Text style={styles.title}>{category.title}</Text>
                <View style={styles.badge}>
                    <Text style={styles.count}>{cardCount} Cards</Text>
                </View>
            </LinearGradient>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '48%',
        aspectRatio: 1,
        borderRadius: 16,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 5,
    },
    gradient: {
        flex: 1,
        borderRadius: 16,
        padding: 16,
        justifyContent: 'space-between',
    },
    icon: {
        fontSize: 32,
    },
    title: {
        fontSize: 18,
        fontWeight: '700',
        color: '#fff',
        marginTop: 8,
    },
    badge: {
        alignSelf: 'flex-start',
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
    },
    count: {
        color: '#fff',
        fontSize: 12,
        fontWeight: '600',
    },
});
