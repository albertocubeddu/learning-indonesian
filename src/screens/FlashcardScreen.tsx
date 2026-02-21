import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useMemo, useState } from 'react';
import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Gesture, GestureDetector, GestureHandlerRootView } from 'react-native-gesture-handler';
import Animated, {
    Extrapolation,
    interpolate,
    runOnJS,
    useAnimatedStyle,
    useSharedValue,
    withSpring
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FlashCard } from '../components/FlashCard';
import { CATEGORIES, FLASHCARDS } from '../data/flashcards';
import { LanguageMode } from '../types';

const { width } = Dimensions.get('window');
const SWIPE_THRESHOLD = width * 0.3;

export default function FlashcardScreen() {
    const router = useRouter();
    const params = useLocalSearchParams();
    const categoryId = params.categoryId as string;
    const mode = params.mode as LanguageMode;

    const category = CATEGORIES.find((c) => c.id === categoryId);
    const categoryCards = useMemo(() => {
        const cards = FLASHCARDS.filter((c) => c.category === categoryId);
        if (categoryId === 'numbers') {
            return [...cards].sort(() => Math.random() - 0.5);
        }
        return cards;
    }, [categoryId]);

    const [currentIndex, setCurrentIndex] = useState(0);
    const [isFlipped, setIsFlipped] = useState(false);

    const translateX = useSharedValue(0);
    const context = useSharedValue({ x: 0 });

    useEffect(() => {
        if (!category) {
            router.back();
        }
    }, [category]);

    if (!category || categoryCards.length === 0) return null;

    const currentCard = categoryCards[currentIndex];

    const handleNext = () => {
        if (currentIndex < categoryCards.length - 1) {
            setIsFlipped(false);
            setCurrentIndex((prev) => prev + 1);
            translateX.value = 0;
        }
    };

    const handlePrev = () => {
        if (currentIndex > 0) {
            setIsFlipped(false);
            setCurrentIndex((prev) => prev - 1);
            translateX.value = 0;
        }
    };

    const handleFlip = () => {
        setIsFlipped((prev) => !prev);
    };

    const panGesture = Gesture.Pan()
        .activeOffsetX([-10, 10]) // Don't activate until swiped 10px horizontally
        .onStart(() => {
            context.value = { x: translateX.value };
        })
        .onUpdate((event) => {
            translateX.value = event.translationX + context.value.x;
        })
        .onEnd(() => {
            if (translateX.value < -SWIPE_THRESHOLD && currentIndex < categoryCards.length - 1) {
                // Swiped Left -> Next
                runOnJS(handleNext)();
            } else if (translateX.value > SWIPE_THRESHOLD && currentIndex > 0) {
                // Swiped Right -> Prev
                runOnJS(handlePrev)();
            } else {
                // Return to center
                translateX.value = withSpring(0);
            }
        });

    const tapGesture = Gesture.Tap()
        .onEnd(() => {
            runOnJS(handleFlip)();
        });

    // Race allowing both; Pan requires movement, Tap requires no movement (default)
    const composedGesture = Gesture.Race(panGesture, tapGesture);

    const cardStyle = useAnimatedStyle(() => {
        const rotate = interpolate(
            translateX.value,
            [-width, 0, width],
            [-10, 0, 10],
            Extrapolation.CLAMP
        );

        return {
            transform: [
                { translateX: translateX.value },
                { rotate: `${rotate}deg` }
            ],
        };
    });

    const getFrontText = () => mode === 'indonesian-to-english' ? currentCard.indonesian : currentCard.english;
    const getBackText = () => mode === 'indonesian-to-english' ? currentCard.english : currentCard.indonesian;

    return (
        <GestureHandlerRootView style={styles.container}>
            <SafeAreaView style={styles.safeArea}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => router.back()} style={styles.closeButton}>
                        <Ionicons name="close" size={28} color="#2C3E50" />
                    </TouchableOpacity>
                    <View style={styles.progressContainer}>
                        <Text style={styles.progressText}>
                            {currentIndex + 1} / {categoryCards.length}
                        </Text>
                        <View style={styles.progressBar}>
                            <View
                                style={[
                                    styles.progressFill,
                                    {
                                        width: `${((currentIndex + 1) / categoryCards.length) * 100}%`,
                                        backgroundColor: category.colors[0]
                                    }
                                ]}
                            />
                        </View>
                    </View>
                    <View style={{ width: 28 }} />
                </View>

                <View style={styles.cardContainer}>
                    <GestureDetector gesture={composedGesture}>
                        <Animated.View style={[styles.cardWrapper, cardStyle]}>
                            <FlashCard
                                frontText={getFrontText()}
                                backText={getBackText()}
                                isFlipped={isFlipped}
                                onFlip={() => { }} // Handled by gesture now
                                colors={category.colors}
                            />
                        </Animated.View>
                    </GestureDetector>
                </View>

                <View style={styles.controls}>
                    <TouchableOpacity
                        onPress={handlePrev}
                        style={[styles.controlButton, currentIndex === 0 && styles.disabledButton]}
                        disabled={currentIndex === 0}
                    >
                        <Ionicons name="arrow-back" size={24} color={currentIndex === 0 ? '#CBD5E0' : '#2C3E50'} />
                    </TouchableOpacity>

                    <Text style={styles.hintText}>Swipe or Tap to Navigate</Text>

                    <TouchableOpacity
                        onPress={handleNext}
                        style={[styles.controlButton, currentIndex === categoryCards.length - 1 && styles.disabledButton]}
                        disabled={currentIndex === categoryCards.length - 1}
                    >
                        <Ionicons name="arrow-forward" size={24} color={currentIndex === categoryCards.length - 1 ? '#CBD5E0' : '#2C3E50'} />
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        </GestureHandlerRootView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F7F9FC',
    },
    safeArea: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 24,
        marginBottom: 20,
    },
    closeButton: {
        padding: 8,
        borderRadius: 20,
        backgroundColor: '#EDF2F7',
    },
    progressContainer: {
        alignItems: 'center',
        flex: 1,
        marginHorizontal: 20,
    },
    progressText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#718096',
        marginBottom: 6,
    },
    progressBar: {
        width: '100%',
        height: 6,
        backgroundColor: '#E2E8F0',
        borderRadius: 3,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        borderRadius: 3,
    },
    cardContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
    },
    cardWrapper: {
        width: '100%',
        aspectRatio: 0.8,
    },
    controls: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 32,
        paddingBottom: 40,
    },
    controlButton: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
    },
    disabledButton: {
        opacity: 0.5,
        shadowOpacity: 0.05,
    },
    hintText: {
        color: '#A0AEC0',
        fontSize: 14,
        fontWeight: '500',
    },
});
