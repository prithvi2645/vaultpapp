import * as React from 'react'
import { Dimensions, ScrollView, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { useSignUp } from '@clerk/clerk-expo'
import { Link, useRouter } from 'expo-router'

const { width } = Dimensions.get('window')

export default function SignUpScreen() {
  const { isLoaded, signUp, setActive } = useSignUp()
  const router = useRouter()

  const [emailAddress, setEmailAddress] = React.useState('')
  const [password, setPassword] = React.useState('')
  const [pendingVerification, setPendingVerification] = React.useState(false)
  const [code, setCode] = React.useState('')

  const onSignUpPress = async () => {
    if (!isLoaded) return

    try {
      await signUp.create({ emailAddress, password })
      await signUp.prepareEmailAddressVerification({ strategy: 'email_code' })
      setPendingVerification(true)
    } catch (err) {
      console.error(JSON.stringify(err, null, 2))
    }
  }

  const onVerifyPress = async () => {
    if (!isLoaded) return

    try {
      const signUpAttempt = await signUp.attemptEmailAddressVerification({ code })
      if (signUpAttempt.status === 'complete') {
        await setActive({ session: signUpAttempt.createdSessionId })
        router.replace('/home')
      } else {
        console.error(JSON.stringify(signUpAttempt, null, 2))
      }
    } catch (err) {
      console.error(JSON.stringify(err, null, 2))
    }
  }

  if (pendingVerification) {
    return (
      <ScrollView style={styles.container} contentContainerStyle={{ paddingVertical: 40 }}>
        <StatusBar barStyle="dark-content" />
        <View style={styles.hero}>
          <Text style={styles.title}>VaultUp</Text>
          <Text style={styles.subtitle}>Verify your email</Text>
        </View>
        <View style={styles.section}>
          <TextInput
            style={styles.input}
            value={code}
            placeholder="Enter verification code"
            placeholderTextColor="#6B7280"
            onChangeText={(code) => setCode(code)}
          />
          <TouchableOpacity style={styles.button} onPress={onVerifyPress}>
            <Text style={styles.buttonText}>Verify</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    )
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingVertical: 40 }}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.hero}>
        <Text style={styles.title}>VaultUp</Text>
        <Text style={styles.subtitle}>Sign up to start your adventure!</Text>
      </View>
      <View style={styles.section}>
        <TextInput
          style={styles.input}
          autoCapitalize="none"
          value={emailAddress}
          placeholder="Enter email"
          placeholderTextColor="#6B7280"
          onChangeText={(email) => setEmailAddress(email)}
        />
        <TextInput
          style={styles.input}
          value={password}
          placeholder="Enter password"
          placeholderTextColor="#6B7280"
          secureTextEntry
          onChangeText={(password) => setPassword(password)}
        />
        <TouchableOpacity style={styles.button} onPress={onSignUpPress}>
          <Text style={styles.buttonText}>Continue</Text>
        </TouchableOpacity>
        <View style={styles.signUpRow}>
          <Text style={{ color: '#6B7280' }}>Already have an account? </Text>
          <Link href="/sign-in">
            <Text style={styles.signUpLink}>Sign in</Text>
          </Link>
        </View>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F4F6' },
  hero: { paddingHorizontal: 20, marginBottom: 30 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#6D28D9', marginBottom: 6 },
  subtitle: { fontSize: 16, color: '#4C1D95' },
  section: { paddingHorizontal: 20 },
  input: {
    backgroundColor: '#fff',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 12,
    fontSize: 16,
    marginTop: 12,
    color: '#111827',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  button: {
    backgroundColor: '#7C3AED',
    marginTop: 20,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontWeight: '600', fontSize: 16 },
  signUpRow: { flexDirection: 'row', marginTop: 16, justifyContent: 'center' },
  signUpLink: { color: '#6D28D9', fontWeight: '600' },
})
