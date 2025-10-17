import React, { useState } from 'react'
import { Button, Text, TextInput, View } from 'react-native'
import { SupabaseProvider, useAuth } from './supabase-provider'

const SignInInner: React.FC = () => {
  const { user, signInWithEmail, signOut } = useAuth()
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const handleSignIn = async () => {
    setMessage('')
    const { error } = await signInWithEmail(email)
    if (error) setMessage(error.message)
    else setMessage('Check your email for a login link')
  }

  return (
    <View style={{ flex: 1, padding: 16, justifyContent: 'center' }}>
      <Text style={{ fontSize: 18, marginBottom: 8 }}>Sign in</Text>
      {user ? (
        <>
          <Text style={{ marginBottom: 8 }}>Signed in as {user.email}</Text>
          <Button title="Sign out" onPress={() => signOut()} />
        </>
      ) : (
        <>
          <TextInput
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            style={{ height: 44, borderColor: '#ccc', borderWidth: 1, marginBottom: 12, paddingHorizontal: 8 }}
          />
          <Button title="Send magic link" onPress={handleSignIn} />
          {message ? <Text style={{ marginTop: 12 }}>{message}</Text> : null}
        </>
      )}
    </View>
  )
}

const SignInScreen: React.FC = () => {
  return (
    <SupabaseProvider>
      <SignInInner />
    </SupabaseProvider>
  )
}

export default SignInScreen
