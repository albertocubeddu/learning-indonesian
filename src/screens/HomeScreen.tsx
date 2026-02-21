import { useRouter } from 'expo-router';
import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CategoryCard } from '../components/CategoryCard';
import { CATEGORIES, FLASHCARDS } from '../data/flashcards';

export default function HomeScreen() {
    const router = useRouter();

    const getCardCount = (categoryId: string) => {
        return FLASHCARDS.filter((card) => card.category === categoryId).length;
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.greeting}>Selamat Datang! 👋</Text>
                <Text style={styles.subtitle}>Let's learn Indonesian</Text>
            </View>

            <FlatList
                data={CATEGORIES}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <CategoryCard
                        category={item}
                        cardCount={getCardCount(item.id)}
                        onPress={() => router.push(`/category/${item.id}`)}
                    />
                )}
                numColumns={2}
                columnWrapperStyle={styles.columnWrapper}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F7F9FC',
    },
    header: {
        padding: 24,
        paddingBottom: 16,
    },
    greeting: {
        fontSize: 32,
        fontWeight: '800',
        color: '#1A2138',
    },
    subtitle: {
        fontSize: 18,
        color: '#7F8C8D',
        marginTop: 8,
    },
    listContent: {
        padding: 24,
        paddingTop: 8,
    },
    columnWrapper: {
        justifyContent: 'space-between',
    },
});
