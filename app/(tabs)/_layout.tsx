import { COLORS } from '@/constants/color';
import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import React from 'react';

const TabLayouts = () => {
    return <Tabs screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: COLORS.Active,
        tabBarInactiveTintColor: COLORS.Inactive,
        tabBarStyle: {
            backgroundColor: COLORS.white,
            borderTopColor: COLORS.border,
            borderWidth: 1,
            paddingBottom: 8,
            paddingTop: 10,
        },
        tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: "600",
        }
    }}
        initialRouteName="recipe"
    >
        <Tabs.Screen name='index' options={{ title: "Home", tabBarIcon: ({ color, size }) => (<Ionicons name='home' size={size} color={color} />) }} />
        <Tabs.Screen name='recipe' options={{ title: "Recipe", tabBarIcon: ({ color, size }) => (<Ionicons name='receipt' size={size} color={color} />) }} />
    </Tabs>
}

export default TabLayouts