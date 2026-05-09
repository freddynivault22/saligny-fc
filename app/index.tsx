import { supabase } from '@/lib/supabase';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Image, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const CLUB_PASSWORD = 'club2024';

export default function LoginScreen() {
  const router = useRouter();
  const [identifiant, setIdentifiant] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const [error, setError] = useState('');
  const [showSignUp, setShowSignUp] = useState(false);

  const handleLogin = async () => {
    setError('');
    if (!identifiant.trim()) {
      setError('Merci de saisir votre email.');
      return;
    }
    if (!motDePasse.trim()) {
      setError('Merci de saisir votre mot de passe.');
      return;
    }

    const email = identifiant.trim().toLowerCase();

    try {
      console.log('Tentative de connexion avec:', email);
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password: motDePasse,
      });

      console.log('Réponse Supabase connexion:', { data, error });

      if (error) {
        console.error('Erreur Supabase connexion:', error);
        setError('Email ou mot de passe incorrect.');
        return;
      }

      router.push('/home');
    } catch (err) {
      console.error('Erreur catch connexion:', err);
      setError('Erreur de connexion. Vérifiez votre connexion internet.');
    }
  };

  if (showSignUp) {
    return <SignUpScreen onBack={() => setShowSignUp(false)} />;
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Logo du club */}
<View style={styles.logoContainer}>
  <Image
    source={require('@/assets/images/logo.png')}
    style={styles.logo}
    resizeMode="contain"
  />
</View>

        <View style={styles.card}>
          <Text style={styles.title}>Connexion</Text>
          
          <TextInput
            value={identifiant}
            onChangeText={(text) => {
              setIdentifiant(text);
              setError('');
            }}
            placeholder="Email"
            keyboardType="email-address"
            autoCapitalize="none"
            style={styles.input}
            placeholderTextColor="#999"
          />

          <TextInput
            value={motDePasse}
            onChangeText={(text) => {
              setMotDePasse(text);
              setError('');
            }}
            placeholder="Mot de passe"
            secureTextEntry
            style={styles.input}
            placeholderTextColor="#999"
          />

          {error ? <Text style={styles.error}>{error}</Text> : null}

          <TouchableOpacity style={styles.button} onPress={handleLogin}>
            <Text style={styles.buttonText}>Se connecter</Text>
          </TouchableOpacity>

          <View style={styles.signupContainer}>
            <Text style={styles.signupText}>Pas encore de compte ? </Text>
            <TouchableOpacity onPress={() => setShowSignUp(true)}>
              <Text style={styles.signupLink}>Créer un compte</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function SignUpScreen({ onBack }: { onBack: () => void }) {
  const router = useRouter();
  const [identifiant, setIdentifiant] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const [motDePasseClub, setMotDePasseClub] = useState('');
  const [error, setError] = useState('');

  const handleSignUp = async () => {
    setError('');
    if (!identifiant.trim()) {
      setError('Merci de saisir votre email.');
      return;
    }
    if (!motDePasse.trim()) {
      setError('Merci de saisir votre mot de passe.');
      return;
    }
    if (!motDePasseClub.trim()) {
      setError('Merci de saisir le mot de passe du club.');
      return;
    }
    if (motDePasseClub !== CLUB_PASSWORD) {
      setError('Le mot de passe du club est incorrect.');
      return;
    }

    try {
      const email = identifiant.trim().toLowerCase();
      console.log('Tentative d\'inscription avec:', email);
      const { data, error } = await supabase.auth.signUp({
        email,
        password: motDePasse,
      });

      console.log('Réponse Supabase:', { data, error });

      if (error) {
        console.error('Erreur Supabase:', error);
        if (error.message.includes('already registered')) {
          setError('Cet email est déjà utilisé.');
        } else if (error.message.includes('Invalid email')) {
          setError('Format d\'email invalide.');
        } else if (error.message.includes('rate limit')) {
          setError('Trop de tentatives d\'email. Attends quelques minutes ou désactive la confirmation par email dans Supabase.');
        } else if (error.message.includes('Password should be at least')) {
          setError('Le mot de passe doit contenir au moins 6 caractères.');
        } else {
          setError(`Erreur: ${error.message}`);
        }
        return;
      }

      alert('Compte créé avec succès ! Vous pouvez maintenant vous connecter.');
      onBack();
    } catch (err) {
      console.error('Erreur catch:', err);
      setError('Erreur de création du compte. Vérifiez votre connexion internet.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Logo du club */}
        <View style={styles.logoContainer}>
          <Image
            source={require('@/assets/images/logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        <View style={styles.card}>
          <Text style={styles.title}>Créer un compte</Text>

          <TextInput
            value={identifiant}
            onChangeText={(text) => {
              setIdentifiant(text);
              setError('');
            }}
            placeholder="Email"
            keyboardType="email-address"
            autoCapitalize="none"
            style={styles.input}
            placeholderTextColor="#999"
          />

          <TextInput
            value={motDePasse}
            onChangeText={(text) => {
              setMotDePasse(text);
              setError('');
            }}
            placeholder="Mot de passe"
            secureTextEntry
            style={styles.input}
            placeholderTextColor="#999"
          />

          <TextInput
            value={motDePasseClub}
            onChangeText={(text) => {
              setMotDePasseClub(text);
              setError('');
            }}
            placeholder="Mot de passe du club"
            secureTextEntry
            style={styles.input}
            placeholderTextColor="#999"
          />

          {error ? <Text style={styles.error}>{error}</Text> : null}

          <TouchableOpacity style={styles.button} onPress={handleSignUp}>
            <Text style={styles.buttonText}>Créer mon compte</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.backButton} onPress={onBack}>
            <Text style={styles.backButtonText}>Retour à la connexion</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logo: {
    width: 120,
    height: 120,
  },
  card: {
    borderRadius: 16,
    padding: 24,
    backgroundColor: '#fff',
    shadowColor: '#DC2626',
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 24,
    color: '#DC2626',
    textAlign: 'center',
  },
  input: {
    borderWidth: 2,
    borderColor: '#DC2626',
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
    fontSize: 16,
    color: '#000',
  },
  button: {
    backgroundColor: '#DC2626',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 12,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  backButton: {
    borderWidth: 2,
    borderColor: '#DC2626',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
  },
  backButtonText: {
    color: '#DC2626',
    fontSize: 14,
    fontWeight: '600',
  },
  error: {
    color: '#DC2626',
    marginBottom: 12,
    fontSize: 14,
    fontWeight: '500',
  },
  signupContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 16,
    flexWrap: 'wrap',
  },
  signupText: {
    color: '#666',
    fontSize: 14,
  },
  signupLink: {
    color: '#DC2626',
    fontSize: 14,
    fontWeight: '700',
    textDecorationLine: 'underline',
  },
});
