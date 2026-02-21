import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CATEGORIES, FLASHCARDS } from '../data/flashcards';
import { LanguageMode } from '../types';

export default function CategoryScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const [mode, setMode] = useState<LanguageMode>('indonesian-to-english');

    const category = CATEGORIES.find((c) => c.id === id);
    const cardCount = FLASHCARDS.filter((c) => c.category === id).length;

    if (!category) return null;

    const handleStart = () => {
        router.push({
            pathname: '/flashcard',
            params: { categoryId: category.id, mode },
        });
    };

    return (
        <View style={styles.container}>
            <LinearGradient colors={category.colors} style={styles.header}>
                <SafeAreaView>
                    <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                        <Ionicons name="arrow-back" size={28} color="#fff" />
                    </TouchableOpacity>
                    <View style={styles.headerContent}>
                        <Text style={styles.icon}>{category.icon}</Text>
                        <Text style={styles.title}>{category.title}</Text>
                        <Text style={styles.subtitle}>{cardCount} Cards</Text>
                    </View>
                </SafeAreaView>
            </LinearGradient>

            <View style={styles.content}>
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Learning Mode</Text>

                    <TouchableOpacity
                        style={[styles.option, mode === 'indonesian-to-english' && styles.optionSelected]}
                        onPress={() => setMode('indonesian-to-english')}
                    >
                        <Text style={styles.flag}>🇮🇩 ➜ 🇬🇧</Text>
                        <Text style={styles.optionText}>Indonesian First</Text>
                        {mode === 'indonesian-to-english' && <Ionicons name="checkmark-circle" size={24} color="#4FACFE" />}
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[styles.option, mode === 'english-to-indonesian' && styles.optionSelected]}
                        onPress={() => setMode('english-to-indonesian')}
                    >
                        <Text style={styles.flag}>🇬🇧 ➜ 🇮🇩</Text>
                        <Text style={styles.optionText}>English First</Text>
                        {mode === 'english-to-indonesian' && <Ionicons name="checkmark-circle" size={24} color="#4FACFE" />}
                    </TouchableOpacity>
                </View>

                <TouchableOpacity onPress={handleStart} style={styles.buttonContainer}>
                    <LinearGradient
                        colors={category.colors}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={styles.button}
                    >
                        <Text style={styles.buttonText}>Start Practice</Text>
                        <Ionicons name="play" size={24} color="#fff" />
                    </LinearGradient>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    header: {
        paddingBottom: 40,
        borderBottomLeftRadius: 32,
        borderBottomRightRadius: 32,
    },
    backButton: {
        padding: 16,
    },
    headerContent: {
        alignItems: 'center',
        marginTop: 10,
    },
    icon: {
        fontSize: 64,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#fff',
        marginTop: 16,
    },
    subtitle: {
        fontSize: 16,
        color: 'rgba(255, 255, 255, 0.9)',
        marginTop: 8,
    },
    content: {
        flex: 1,
        padding: 24,
        justifyContent: 'space-between',
    },
    section: {
        marginTop: 20,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#1A2138',
        marginBottom: 16,
    },
    option: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F7F9FC',
        padding: 20,
        borderRadius: 16,
        marginBottom: 12,
        borderWidth: 2,
        borderColor: 'transparent',
    },
    optionSelected: {
        borderColor: '#4FACFE',
        backgroundColor: '#F0F9FF',
    },
    flag: {
        fontSize: 24,
        marginRight: 16,
    },
    optionText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#2C3E50',
        flex: 1,
    },
    buttonContainer: {
        marginBottom: 20,
        shadowColor: '#4FACFE',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 16,
        elevation: 8,
    },
    button: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
        borderRadius: 20,
    },
    buttonText: {
        color: '#fff',
        fontSize: 20,
        fontWeight: 'bold',
        marginRight: 12,
    },
});
