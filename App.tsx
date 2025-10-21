import { ProyectData } from "./data/proyect";
import { ScrollView, View, Text, Image, TextInput, Animated, Dimensions, Platform } from "react-native";
import { useState, useEffect, useRef } from "react";
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { ProyectCard } from "./components/ProyectCard";

const { width } = Dimensions.get('window');

// Datos de habilidades técnicas con colores vibrantes
const technicalSkills = [
    { icon: "💻", name: "React Native", level: 40, color: "#61DAFB", gradient: ['#00D9FF', '#61DAFB'] },
    { icon: "⚛️", name: "TypeScript", level: 55, color: "#3178C6", gradient: ['#007ACC', '#3178C6'] },
    { icon: "🎨", name: "TailwindCSS", level: 80, color: "#06B6D4", gradient: ['#0EA5E9', '#06B6D4'] },
    { icon: "📱", name: "Expo", level: 38, color: "#4630EB", gradient: ['#000020', '#4630EB'] }
];

// Componente animado para barra de progreso con gradiente
const SkillBar = ({ skill, index }: { skill: any, index: number }) => {
    const progressAnim = useRef(new Animated.Value(0)).current;
    const scaleAnim = useRef(new Animated.Value(0.95)).current;

    useEffect(() => {
        Animated.parallel([
            Animated.timing(progressAnim, {
                toValue: skill.level,
                duration: 1200,
                delay: index * 200,
                useNativeDriver: false,
            }),
            Animated.spring(scaleAnim, {
                toValue: 1,
                delay: index * 200,
                useNativeDriver: true,
            })
        ]).start();
    }, []);

    const widthValue = progressAnim.interpolate({
        inputRange: [0, 100],
        outputRange: ['0%', '100%'],
    });

    return (
        <Animated.View 
            style={{ 
                transform: [{ scale: scaleAnim }],
                marginBottom: 20,
            }}
        >
            <View className="flex-row items-center justify-between mb-3">
                <View className="flex-row items-center flex-1">
                    <LinearGradient
                        colors={skill.gradient}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={{
                            width: 48,
                            height: 48,
                            borderRadius: 16,
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginRight: 12,
                            shadowColor: skill.color,
                            shadowOffset: { width: 0, height: 4 },
                            shadowOpacity: 0.3,
                            shadowRadius: 8,
                            elevation: 8,
                        }}
                    >
                        <Text style={{ fontSize: 24 }}>{skill.icon}</Text>
                    </LinearGradient>
                    <View>
                        <Text style={{ fontSize: 16, fontWeight: '800', color: '#1f2937' }}>
                            {skill.name}
                        </Text>
                        <Text style={{ fontSize: 12, color: '#6b7280', fontWeight: '600' }}>
                            Nivel: {skill.level}%
                        </Text>
                    </View>
                </View>
            </View>
            <View style={{
                height: 12,
                backgroundColor: '#f3f4f6',
                borderRadius: 20,
                overflow: 'hidden',
            }}>
                <Animated.View style={{ width: widthValue }}>
                    <LinearGradient
                        colors={skill.gradient}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={{ height: '100%', borderRadius: 20 }}
                    />
                </Animated.View>
            </View>
        </Animated.View>
    );
};

// Componente para hobby cards con diseño premium
const HobbyCard = ({ emoji, title, color, index }: { emoji: string; title: string; color: string; index: number }) => {
    const scaleAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.spring(scaleAnim, {
            toValue: 1,
            delay: index * 100,
            tension: 50,
            friction: 7,
            useNativeDriver: true,
        }).start();
    }, []);

    return (
        <Animated.View 
            style={{ 
                width: (width - 60) / 2,
                transform: [{ scale: scaleAnim }]
            }}
        >
            <LinearGradient
                colors={[color + '20', color + '10']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={{
                    borderRadius: 24,
                    padding: 20,
                    marginBottom: 16,
                    alignItems: 'center',
                    borderWidth: 2,
                    borderColor: color + '30',
                    shadowColor: color,
                    shadowOffset: { width: 0, height: 8 },
                    shadowOpacity: 0.2,
                    shadowRadius: 16,
                    elevation: 10,
                }}
            >
                <View style={{
                    width: 72,
                    height: 72,
                    borderRadius: 20,
                    backgroundColor: color + '30',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 12,
                }}>
                    <Text style={{ fontSize: 40 }}>{emoji}</Text>
                </View>
                <Text style={{ 
                    fontSize: 15, 
                    fontWeight: '800', 
                    color: '#1f2937',
                    textAlign: 'center'
                }}>
                    {title}
                </Text>
            </LinearGradient>
        </Animated.View>
    );
};

export default function App() {
    const [searchQuery, setSearchQuery] = useState<string>('');
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const slideAnim = useRef(new Animated.Value(50)).current;
    const rotateAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 1000,
                useNativeDriver: true,
            }),
            Animated.spring(slideAnim, {
                toValue: 0,
                tension: 50,
                friction: 8,
                useNativeDriver: true,
            }),
            Animated.loop(
                Animated.sequence([
                    Animated.timing(rotateAnim, {
                        toValue: 1,
                        duration: 3000,
                        useNativeDriver: true,
                    }),
                    Animated.timing(rotateAnim, {
                        toValue: 0,
                        duration: 3000,
                        useNativeDriver: true,
                    })
                ])
            )
        ]).start();
    }, []);

    const rotate = rotateAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '360deg']
    });
    
    const filteredProyect = ProyectData.filter(
        (proyect) =>
            proyect.Titulo.toLowerCase().includes(searchQuery.toLowerCase()) ||
            proyect.Proyect.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handlePress = (title: string): void => {
        console.log(`Presionaste: ${title}`);
    };

    return (
        <View style={{ flex: 1, backgroundColor: '#fafbff' }}>
            <StatusBar style="light" />
            <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
                {/* Header ultra premium con gradiente y animación */}
                <LinearGradient
                    colors={['#667eea', '#764ba2', '#f093fb']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={{ 
                        paddingTop: 60, 
                        paddingBottom: 100, 
                        paddingHorizontal: 24,
                        position: 'relative',
                    }}
                >
                    {/* Círculos decorativos animados */}
                    <Animated.View style={{
                        position: 'absolute',
                        top: 40,
                        right: 30,
                        width: 100,
                        height: 100,
                        borderRadius: 50,
                        backgroundColor: 'rgba(255, 255, 255, 0.1)',
                        transform: [{ rotate }]
                    }} />
                    <View style={{
                        position: 'absolute',
                        bottom: 50,
                        left: 20,
                        width: 80,
                        height: 80,
                        borderRadius: 40,
                        backgroundColor: 'rgba(255, 255, 255, 0.08)',
                    }} />
                    
                    <View style={{ alignItems: 'center', zIndex: 10 }}>
                        <Text style={{ 
                            color: 'white', 
                            fontSize: 42, 
                            fontWeight: '900',
                            marginBottom: 12,
                            textShadowColor: 'rgba(0, 0, 0, 0.3)',
                            textShadowOffset: { width: 0, height: 4 },
                            textShadowRadius: 10,
                        }}>
                            ✨ MI APP PERSONAL 
                        </Text>
                        <View style={{
                            backgroundColor: 'rgba(255, 255, 255, 0.25)',
                            paddingHorizontal: 20,
                            paddingVertical: 10,
                            borderRadius: 20,
                            borderWidth: 1,
                            borderColor: 'rgba(255, 255, 255, 0.3)',
                        }}>
                            <Text style={{ 
                                color: 'white', 
                                fontSize: 14, 
                                fontWeight: '700',
                                letterSpacing: 1
                            }}>
                                💼 Desarrolladora de Software
                            </Text>
                        </View>
                    </View>
                </LinearGradient>

                {/* Avatar con diseño ultra premium y sombras */}
                <Animated.View 
                    style={{ 
                        opacity: fadeAnim,
                        transform: [{ translateY: slideAnim }],
                        alignItems: 'center',
                        marginTop: -70,
                        marginBottom: 24,
                    }}
                >
                    {/* Marco del avatar con gradiente rotante */}
                    <View style={{
                        shadowColor: '#764ba2',
                        shadowOffset: { width: 0, height: 20 },
                        shadowOpacity: 0.5,
                        shadowRadius: 30,
                        elevation: 20,
                    }}>
                        <LinearGradient
                            colors={['#667eea', '#764ba2', '#f093fb', '#667eea']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            style={{
                                padding: 6,
                                borderRadius: 40,
                            }}
                        >
                            <View style={{
                                backgroundColor: 'white',
                                padding: 6,
                                borderRadius: 36,
                            }}>
                                <Image
                                    source={{ uri: 'https://tse1.mm.bing.net/th/id/OIP._Ha47b9Wkr0NOgkgoIF9-AHaEK?pid=Api&P=0&h=180' }}
                                    style={{ 
                                        width: 140, 
                                        height: 140, 
                                        borderRadius: 32 
                                    }}
                                />
                            </View>
                        </LinearGradient>
                    </View>
                    
                    <View style={{ alignItems: 'center', marginTop: 20, paddingHorizontal: 24 }}>
                        <Text style={{ 
                            fontSize: 32, 
                            fontWeight: '900', 
                            color: '#1f2937',
                            textAlign: 'center',
                            marginBottom: 6
                        }}>
                            Emily Vanessa Remicio
                        </Text>
                        <Text style={{ 
                            fontSize: 16, 
                            color: '#6b7280',
                            textAlign: 'center',
                            lineHeight: 24
                        }}>
                            Estudiante de Análisis y Desarrollo de Software
                        </Text>
                        <View style={{
                            backgroundColor: '#eef2ff',
                            paddingHorizontal: 16,
                            paddingVertical: 6,
                            borderRadius: 12,
                            marginTop: 8,
                            borderWidth: 1,
                            borderColor: '#c7d2fe'
                        }}>
                            <Text style={{ 
                                fontSize: 13, 
                                color: '#4f46e5',
                                fontWeight: '800'
                            }}>
                                🎓 SENA
                            </Text>
                        </View>
                    </View>
                </Animated.View>

                {/* Información de Contacto Ultra Premium */}
                <View style={{ marginHorizontal: 20, marginBottom: 24 }}>
                    <LinearGradient
                        colors={['#ffffff', '#f9fafb']}
                        style={{
                            borderRadius: 28,
                            padding: 24,
                            shadowColor: '#000',
                            shadowOffset: { width: 0, height: 10 },
                            shadowOpacity: 0.1,
                            shadowRadius: 20,
                            elevation: 15,
                            borderWidth: 1,
                            borderColor: '#e5e7eb'
                        }}
                    >
                        <ContactItemPremium 
                            icon="📧" 
                            label="Email" 
                            value="emily.remicio@soy.sena.edu.co"
                            gradient={['#dbeafe', '#e0e7ff']}
                        />
                        <View style={{ height: 1, backgroundColor: '#e5e7eb', marginVertical: 16 }} />
                        <ContactItemPremium 
                            icon="📍" 
                            label="Ciudad" 
                            value="Bogotá D.C"
                            gradient={['#f3e8ff', '#fce7f3']}
                        />
                        <View style={{ height: 1, backgroundColor: '#e5e7eb', marginVertical: 16 }} />
                        <ContactItemPremium 
                            icon="🔗" 
                            label="Redes sociales" 
                            value="GitHub"
                            gradient={['#d1fae5', '#dbeafe']}
                        />
                    </LinearGradient>
                </View>

                {/* Sobre Mí con diseño espectacular */}
                <View style={{ marginHorizontal: 20, marginBottom: 24 }}>
                    <SectionHeaderPremium icon="👋" title="Sobre Mí" colors={['#667eea', '#764ba2']} />
                    <LinearGradient
                        colors={['#eef2ff', '#faf5ff']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={{
                            borderRadius: 28,
                            padding: 24,
                            borderWidth: 2,
                            borderColor: '#c7d2fe',
                            shadowColor: '#667eea',
                            shadowOffset: { width: 0, height: 8 },
                            shadowOpacity: 0.15,
                            shadowRadius: 16,
                            elevation: 10,
                        }}
                    >
                        <Text style={{ 
                            fontSize: 16, 
                            color: '#374151',
                            lineHeight: 26,
                            fontWeight: '500'
                        }}>
                            Soy una joven apasionada por el desarrollo de software, siempre buscando aprender nuevas tecnologías y mejorar mis habilidades. Me gusta la naturaleza, la música y pasar tiempo con mis amigos y familiares.
                        </Text>
                    </LinearGradient>
                </View>

                {/* Habilidades Técnicas con animación premium */}
                <View style={{ marginHorizontal: 20, marginBottom: 24 }}>
                    <SectionHeaderPremium icon="🚀" title="Habilidades Técnicas" colors={['#8b5cf6', '#ec4899']} />
                    <View style={{
                        backgroundColor: 'white',
                        borderRadius: 28,
                        padding: 24,
                        shadowColor: '#000',
                        shadowOffset: { width: 0, height: 10 },
                        shadowOpacity: 0.1,
                        shadowRadius: 20,
                        elevation: 15,
                        borderWidth: 1,
                        borderColor: '#f3f4f6'
                    }}>
                        {technicalSkills.map((skill, index) => (
                            <SkillBar key={index} skill={skill} index={index} />
                        ))}
                    </View>
                </View>

                {/* Intereses y Hobbies ultra premium */}
                <View style={{ marginHorizontal: 20, marginBottom: 24 }}>
                    <SectionHeaderPremium icon="💫" title="Intereses y Hobbies" colors={['#ec4899', '#f97316']} />
                    <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
                        <HobbyCard emoji="🍳" title="Cocinar" color="#f97316" index={0} />
                        <HobbyCard emoji="🏐" title="Voleibol" color="#3b82f6" index={1} />
                        <HobbyCard emoji="✏️" title="Dibujar" color="#8b5cf6" index={2} />
                        <HobbyCard emoji="💃" title="Danzar" color="#ec4899" index={3} />
                    </View>
                </View>

                {/* Buscador de Proyectos ultra moderno */}
                <View style={{ marginHorizontal: 20, marginBottom: 16 }}>
                    <SectionHeaderPremium icon="💼" title="Mis Proyectos" colors={['#06b6d4', '#0ea5e9']} />
                    <View style={{
                        backgroundColor: 'white',
                        borderRadius: 20,
                        overflow: 'hidden',
                        borderWidth: 2,
                        borderColor: '#e0f2fe',
                        shadowColor: '#06b6d4',
                        shadowOffset: { width: 0, height: 6 },
                        shadowOpacity: 0.15,
                        shadowRadius: 12,
                        elevation: 8,
                    }}>
                        <TextInput
                            value={searchQuery}
                            onChangeText={setSearchQuery}
                            placeholder="🔍 Buscar proyectos..."
                            placeholderTextColor="#9ca3af"
                            style={{
                                paddingHorizontal: 20,
                                paddingVertical: 16,
                                color: '#1f2937',
                                fontSize: 16,
                                fontWeight: '600'
                            }}
                        />
                    </View>
                </View>

                {/* Lista de Proyectos */}
                <View style={{ marginHorizontal: 20, marginBottom: 32 }}>
                    {filteredProyect.length > 0 ? (
                        filteredProyect.map((proyect) => (
                            <ProyectCard
                                key={proyect.id}
                                proyect={proyect}
                                onPress={handlePress}
                            />
                        ))
                    ) : (
                        <View style={{
                            backgroundColor: 'white',
                            borderRadius: 28,
                            padding: 40,
                            alignItems: 'center',
                            borderWidth: 1,
                            borderColor: '#f3f4f6',
                            shadowColor: '#000',
                            shadowOffset: { width: 0, height: 8 },
                            shadowOpacity: 0.08,
                            shadowRadius: 16,
                            elevation: 10,
                        }}>
                            <View style={{
                                backgroundColor: '#f3f4f6',
                                width: 80,
                                height: 80,
                                borderRadius: 40,
                                alignItems: 'center',
                                justifyContent: 'center',
                                marginBottom: 16
                            }}>
                                <Text style={{ fontSize: 48 }}>🔍</Text>
                            </View>
                            <Text style={{ 
                                color: '#1f2937', 
                                fontSize: 20, 
                                fontWeight: '800',
                                marginBottom: 8
                            }}>
                                No hay resultados
                            </Text>
                            <Text style={{ 
                                color: '#6b7280', 
                                textAlign: 'center', 
                                fontSize: 14
                            }}>
                                No se encontraron proyectos con ese término
                            </Text>
                        </View>
                    )}
                </View>

                {/* Footer ultra premium */}
                <LinearGradient
                    colors={['#667eea', '#764ba2', '#f093fb']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={{ 
                        paddingVertical: 40, 
                        alignItems: 'center',
                        shadowColor: '#764ba2',
                        shadowOffset: { width: 0, height: -10 },
                        shadowOpacity: 0.3,
                        shadowRadius: 20,
                        elevation: 15,
                    }}
                >
                    <Text style={{ 
                        color: 'white', 
                        fontSize: 18, 
                        fontWeight: '800',
                        textShadowColor: 'rgba(0, 0, 0, 0.2)',
                        textShadowOffset: { width: 0, height: 2 },
                        textShadowRadius: 4,
                    }}>
                        Hecho con ❤️ por Emily Remicio
                    </Text>
                    <Text style={{ 
                        color: 'rgba(255, 255, 255, 0.8)', 
                        fontSize: 14, 
                        marginTop: 8,
                        fontWeight: '600'
                    }}>
                        © 2025 - Todos los derechos reservados
                    </Text>
                </LinearGradient>
            </ScrollView>
        </View>
    );
}

// Componente premium para items de contacto
const ContactItemPremium = ({ icon, label, value, gradient }: any) => (
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <LinearGradient
            colors={gradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{
                width: 56,
                height: 56,
                borderRadius: 18,
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: 16,
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.1,
                shadowRadius: 8,
                elevation: 5,
            }}
        >
            <Text style={{ fontSize: 26 }}>{icon}</Text>
        </LinearGradient>
        <View style={{ flex: 1 }}>
            <Text style={{ 
                fontSize: 11, 
                color: '#6b7280',
                fontWeight: '700',
                textTransform: 'uppercase',
                letterSpacing: 1,
                marginBottom: 4
            }}>
                {label}
            </Text>
            <Text style={{ 
                fontSize: 15, 
                color: '#1f2937',
                fontWeight: '800'
            }}>
                {value}
            </Text>
        </View>
    </View>
);

// Componente premium para headers de sección
const SectionHeaderPremium = ({ icon, title, colors }: any) => (
    <View style={{ 
        flexDirection: 'row', 
        alignItems: 'center', 
        marginBottom: 16 
    }}>
        <LinearGradient
            colors={colors}
            style={{
                width: 6,
                height: 36,
                borderRadius: 10,
                marginRight: 12,
                shadowColor: colors[0],
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.5,
                shadowRadius: 4,
            }}
        />
        <Text style={{ 
            fontSize: 26, 
            fontWeight: '900', 
            color: '#1f2937',
            letterSpacing: -0.5
        }}>
            {icon} {title}
        </Text>
    </View>
);