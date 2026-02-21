import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
    interpolate,
    useAnimatedStyle,
    useSharedValue,
    withSpring
} from 'react-native-reanimated';

type Props = {
    frontText: string;
    backText: string;
    isFlipped: boolean;
    onFlip: () => void;
    colors: [string, string];
};

export const FlashCard = ({ frontText, backText, isFlipped, onFlip, colors }: Props) => {
    const rotation = useSharedValue(0);

    useEffect(() => {
        rotation.value = withSpring(isFlipped ? 180 : 0, {
            damping: 12,
            stiffness: 90,
        });
    }, [isFlipped]);

    const frontAnimatedStyle = useAnimatedStyle(() => {
        const rotateValue = interpolate(rotation.value, [0, 180], [0, 180]);
        return {
            transform: [
                { perspective: 1000 },
                { rotateY: `${rotateValue}deg` },
            ],
            opacity: rotation.value < 90 ? 1 : 0,
        };
    });

    const backAnimatedStyle = useAnimatedStyle(() => {
        const rotateValue = interpolate(rotation.value, [0, 180], [180, 360]);
        return {
            transform: [
                { perspective: 1000 },
                { rotateY: `${rotateValue}deg` },
            ],
            opacity: rotation.value >= 90 ? 1 : 0,
        };
    });

    return (
        <View style={styles.container}>
            {/* Front Side */}
            <Animated.View style={[styles.card, styles.front, frontAnimatedStyle]}>
                <LinearGradient
                    colors={colors}
                    style={styles.gradient}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                >
                    <Text style={styles.text}>{frontText}</Text>
                    <View style={styles.instruction}>
                        <Text style={styles.instructionText}>Tap to flip</Text>
                    </View>
                </LinearGradient>
            </Animated.View>

            {/* Back Side */}
            <Animated.View style={[styles.card, styles.back, backAnimatedStyle]}>
                <View style={[styles.gradient, styles.backContent]}>
                    <Text style={[styles.text, styles.backText]}>{backText}</Text>
                </View>
            </Animated.View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        aspectRatio: 0.8,
    },
    card: {
        position: 'absolute',
        width: '100%',
        height: '100%',
        borderRadius: 24,
        backfaceVisibility: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.15,
        shadowRadius: 16,
        elevation: 8,
    },
    front: {
        zIndex: 1,
    },
    back: {
        zIndex: 0,
    },
    gradient: {
        flex: 1,
        borderRadius: 24,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
    },
    backContent: {
        backgroundColor: '#fff',
        borderWidth: 2,
        borderColor: '#eee',
    },
    text: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#fff',
        textAlign: 'center',
    },
    backText: {
        color: '#333',
    },
    instruction: {
        position: 'absolute',
        bottom: 24,
        opacity: 0.7,
    },
    instructionText: {
        color: '#fff',
        fontSize: 14,
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
});
