import { COLORS } from '@/constants/color'
import React, { FC } from 'react'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'

interface Props {
    name: string
    handleChangeRecipe: (name: string) => void
    isActive: boolean
    activeColor?: string
    inactiveColor?: string
    activeTextColor?: string
    inactiveTextColor?: string
}

const TagItem: FC<Props> = ({
    name,
    handleChangeRecipe,
    isActive,
    activeColor = COLORS.Active,
    inactiveColor = COLORS.Inactive,
    activeTextColor = COLORS.white,
    inactiveTextColor = COLORS.primary
}) => {
    return (
        <View style={styles.container}>
            <TouchableOpacity onPress={() => handleChangeRecipe(name)}>
                <View style={[
                    styles.badge,
                    { backgroundColor: isActive ? activeColor : inactiveColor }
                ]}>
                    <Text style={[
                        styles.badgeText,
                        { color: isActive ? activeTextColor : inactiveTextColor },
                        isActive && styles.activeBadgeText
                    ]}>{name}</Text>
                </View>
            </TouchableOpacity>
        </View>
    )
}

export default TagItem

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    badge: {
        borderRadius: 25,
        paddingVertical: 10,
        paddingHorizontal: 20,
        elevation: 3,
    },
    badgeText: {
        fontWeight: "500",
    },
    activeBadgeText: {
        fontWeight: "bold",
    }
})
