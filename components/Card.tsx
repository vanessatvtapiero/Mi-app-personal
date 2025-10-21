import React, { JSX } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

interface CardProps {
  title: string;
  icon?: string;
  variant?: 'default' | 'featured' | 'compact' | 'skill' | 'hobby';
  onPress?: () => void;
  actionLabel?: string;
  description?: string;
  level?: number; // Para mostrar nivel de habilidad
}

export function Card({
  title,
  icon = '📄',
  variant = 'default',
  onPress,
  actionLabel = 'Ver más',
  description,
  level,
}: CardProps): JSX.Element {
  
  // Variante para proyectos destacados
  if (variant === 'featured') {
    return (
      <View className="bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl overflow-hidden mb-4 shadow-xl">
        {/* Badge "DESTACADO" */}
        <View className="bg-yellow-400 py-1 px-3 self-start">
          <Text className="text-xs font-bold text-gray-900">⭐ DESTACADO</Text>
        </View>

        <View className="p-6">
          <Text className="text-6xl mb-3">{icon}</Text>
          <Text className="text-2xl font-bold text-white mb-2">{title}</Text>
          {description && (
            <Text className="text-base text-white/90 mb-4 leading-6">{description}</Text>
          )}

          {onPress && (
            <TouchableOpacity
              onPress={onPress}
              className="bg-white py-3 rounded-xl mt-2"
              activeOpacity={0.8}
            >
              <Text className="text-purple-600 text-center font-bold text-sm">
                {actionLabel}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  }

  // Variante para habilidades con barra de progreso
  if (variant === 'skill') {
    return (
      <View className="bg-white rounded-xl p-4 mb-3 shadow-sm">
        <View className="flex-row items-center justify-between mb-2">
          <View className="flex-row items-center flex-1">
            <Text className="text-3xl mr-3">{icon}</Text>
            <Text className="text-base font-semibold text-gray-800">{title}</Text>
          </View>
          {level !== undefined && (
            <Text className="text-xs text-gray-500 font-medium">{level}%</Text>
          )}
        </View>
        
        {level !== undefined && (
          <View className="h-2 bg-gray-200 rounded-full overflow-hidden ml-12">
            <View 
              className="h-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"
              style={{ width: `${level}%` }}
            />
          </View>
        )}

        {onPress && (
          <TouchableOpacity 
            onPress={onPress}
            className="bg-blue-500 px-4 py-2 rounded-lg mt-3 self-end"
            activeOpacity={0.8}
          >
            <Text className="text-white text-xs font-semibold">
              {actionLabel}
            </Text>
          </TouchableOpacity>
        )}
      </View>
    );
  }

  // Variante para hobbies/intereses
  if (variant === 'hobby') {
    return (
      <TouchableOpacity
        onPress={onPress}
        className="bg-white rounded-xl p-4 shadow-sm items-center"
        activeOpacity={0.8}
        disabled={!onPress}
      >
        <Text className="text-4xl mb-2">{icon}</Text>
        <Text className="text-sm font-semibold text-gray-800 text-center">{title}</Text>
        {description && (
          <Text className="text-xs text-gray-500 mt-1 text-center">{description}</Text>
        )}
      </TouchableOpacity>
    );
  }

  // Variante compacta
  if (variant === 'compact') {
    return (
      <View className="bg-white rounded-xl p-4 mb-2 shadow-sm flex-row items-center">
        <Text className="text-2xl mr-3">{icon}</Text>
        <View className="flex-1">
          <Text className="text-sm font-semibold text-gray-800">{title}</Text>
          {description && (
            <Text className="text-xs text-gray-500 mt-1">{description}</Text>
          )}
        </View>
        {onPress && (
          <TouchableOpacity 
            onPress={onPress}
            className="bg-blue-100 px-3 py-2 rounded-lg"
            activeOpacity={0.8}
          >
            <Text className="text-blue-700 text-xs font-semibold">
              {actionLabel}
            </Text>
          </TouchableOpacity>
        )}
      </View>
    );
  }

  // Variante por defecto
  return (
    <View className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-5 mb-3 shadow-sm">
      <View className="flex-row items-center mb-2">
        <Text className="text-3xl mr-3">{icon}</Text>
        <Text className="text-lg font-bold text-gray-800">{title}</Text>
      </View>
      
      {description && (
        <Text className="text-sm text-gray-600 mb-3 leading-5">{description}</Text>
      )}

      {onPress && (
        <TouchableOpacity
          onPress={onPress}
          className="bg-gradient-to-r from-blue-500 to-purple-600 py-3 rounded-xl"
          activeOpacity={0.8}
        >
          <Text className="text-white text-center font-semibold text-sm">
            {actionLabel}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
}