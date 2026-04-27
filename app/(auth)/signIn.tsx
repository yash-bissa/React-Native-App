import { View, Text } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'

const signIn = () => {
  return (
    <View className="flex-1 items-center justify-center bg-background">
      <Text>signIn Here </Text>
      <Link href="/(auth)/signUp" >Create Account</Link>
    </View>
  )
}

export default signIn