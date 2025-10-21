import { Text, TouchableOpacity, View, StyleSheet, Animated } from 'react-native';
import React, { useRef, useEffect } from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

interface Proyect {
    Titulo: string;
    Proyect: string;
    icon?: keyof typeof Ionicons.glyphMap;
    color?: string;
}

interface ProyectCardProps {
    proyect: Proyect;
    onPress: (title: string) => void;
}

export const ProyectCard: React.FC<ProyectCardProps> = ({ proyect, onPress }) => {
    const scaleAnim = useRef(new Animated.Value(1)).current;
    const fadeAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 600,
            useNativeDriver: true,
        }).start();
    }, []);

    const handlePressIn = () => {
        Animated.spring(scaleAnim, {
            toValue: 0.95,
            useNativeDriver: true,
        }).start();
    };

    const handlePressOut = () => {
        Animated.spring(scaleAnim, {
            toValue: 1,
            friction: 3,
            tension: 40,
            useNativeDriver: true,
        }).start();
    };

    const gradientColors = proyect.color 
        ? [proyect.color, `${proyect.color}dd`]
        : ['#6366f1', '#8b5cf6'];

    return (
        <Animated.View
            style={[
                styles.container,
                {
                    transform: [{ scale: scaleAnim }],
                    opacity: fadeAnim,
                },
            ]}
        >
            <TouchableOpacity
                activeOpacity={0.9}
                onPress={() => onPress(proyect.Titulo)}
                onPressIn={handlePressIn}
                onPressOut={handlePressOut}
                style={styles.touchable}
            >
                <LinearGradient
                    colors={gradientColors}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.gradient}
                >
                    {/* Decorative circles */}
                    <View style={styles.decorativeCircle1} />
                    <View style={styles.decorativeCircle2} />

                    <View style={styles.content}>
                        {/* Icon container */}
                        <View style={styles.iconContainer}>
                            <Ionicons
                                name={proyect.icon || 'rocket-outline'}
                                size={32}
                                color="#fff"
                            />
                        </View>

                        {/* Text content */}
                        <View style={styles.textContainer}>
                            <Text style={styles.title} numberOfLines={2}>
                                {proyect.Titulo}
                            </Text>
                            <Text style={styles.description} numberOfLines={3}>
                                {proyect.Proyect}
                            </Text>
                        </View>

                        {/* Arrow indicator */}
                        <View style={styles.arrowContainer}>
                            <Ionicons name="arrow-forward" size={20} color="#fff" />
                        </View>
                    </View>
                </LinearGradient>
            </TouchableOpacity>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginVertical: 8,
        marginHorizontal: 16,
    },
    touchable: {
        borderRadius: 20,
        overflow: 'hidden',
        elevation: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
    },
    gradient: {
        borderRadius: 20,
        overflow: 'hidden',
        position: 'relative',
    },
    decorativeCircle1: {
        position: 'absolute',
        width: 150,
        height: 150,
        borderRadius: 75,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        top: -50,
        right: -30,
    },
    decorativeCircle2: {
        position: 'absolute',
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        bottom: -30,
        left: -20,
    },
    content: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 20,
        minHeight: 120,
    },
    iconContainer: {
        width: 60,
        height: 60,
        borderRadius: 16,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    textContainer: {
        flex: 1,
        marginRight: 12,
    },
    title: {
        fontSize: 20,
        fontWeight: '700',
        color: '#fff',
        marginBottom: 6,
        letterSpacing: 0.5,
    },
    description: {
        fontSize: 14,
        color: 'rgba(255, 255, 255, 0.9)',
        lineHeight: 20,
        fontWeight: '400',
    },
    arrowContainer: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        justifyContent: 'center',
        alignItems: 'center',
    },
});