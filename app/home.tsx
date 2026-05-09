import { supabase } from '@/lib/supabase';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
    Image,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

type IconName = React.ComponentProps<typeof Ionicons>['name'];

const menuItems: Array<{ label: string; icon: IconName }> = [
  { label: 'Accueil', icon: 'home-outline' },
  { label: 'Match en direct', icon: 'radio' },
  { label: 'Équipes', icon: 'people-outline' },
  { label: 'Convocation', icon: 'calendar-outline' },
  { label: 'Profil', icon: 'person-circle-outline' },
];

export default function HomeScreen() {
  const router = useRouter();
  const [activePage, setActivePage] = useState('Accueil');
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
    } finally {
      router.replace('/');
    }
  };

  const handleNav = (page: string) => {
    setActivePage(page);
    setMenuOpen(false);
  };

  const renderContent = () => {
    const title = activePage === 'Accueil' ? 'Hello world' : activePage;
    return (
      <View style={styles.content}>
        <Text style={styles.pageTitle}>{title}</Text>
        <Text style={styles.pageSubtitle}>
          {activePage === 'Accueil'
            ? 'Bienvenue dans l’application du club. Navigue avec le menu pour voir les sections.'
            : `Ici, tu trouveras le contenu de la page “${activePage}”.`}
        </Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.logoWrapper}>
          <Image source={require('@/assets/images/logo.png')} style={styles.logo} resizeMode="contain" />
        </View>
        <View style={styles.titleWrapper}>
          <Text style={styles.appTitle}>{activePage}</Text>
        </View>
        <TouchableOpacity style={styles.headerButton} onPress={() => setMenuOpen(true)}>
          <Ionicons name="menu-outline" size={22} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.headerButton} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={22} color="#fff" />
        </TouchableOpacity>
      </View>

      <View style={styles.body}>{renderContent()}</View>

      {menuOpen ? (
        <View style={styles.sheetOverlay}>
          <TouchableOpacity style={styles.sheetBackdrop} onPress={() => setMenuOpen(false)} />
          <View style={styles.sheet}>
            <View style={styles.sheetHeader}>
              <Text style={styles.sheetTitle}>Navigation</Text>
              <TouchableOpacity onPress={() => setMenuOpen(false)}>
                <Ionicons name="close" size={24} color="#DC2626" />
              </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.sheetContent} showsVerticalScrollIndicator={false}>
              {menuItems.map((item) => (
                <TouchableOpacity
                  key={item.label}
                  style={[styles.sheetItem, activePage === item.label && styles.sheetItemActive]}
                  onPress={() => handleNav(item.label)}
                >
                  <Ionicons
                    name={item.icon}
                    size={20}
                    color={activePage === item.label ? '#fff' : '#DC2626'}
                  />
                  <Text style={[styles.sheetItemText, activePage === item.label && styles.sheetItemTextActive]}>
                    {item.label}
                  </Text>
                </TouchableOpacity>
              ))}

              <TouchableOpacity style={styles.sheetLogout} onPress={handleLogout}>
                <Ionicons name="log-out-outline" size={20} color="#fff" />
                <Text style={styles.sheetLogoutText}>Se déconnecter</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#DC2626',
    paddingVertical: 6,
    paddingHorizontal: 10,
  },
  logoWrapper: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 28,
    height: 28,
  },
  titleWrapper: {
    flex: 1,
    marginLeft: 12,
  },
  appTitle: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '700',
  },
  headerButton: {
    padding: 4,
    marginLeft: 6,
  },
  body: {
    flex: 1,
    padding: 24,
    backgroundColor: '#fff',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 24,
  },
  pageTitle: {
    fontSize: 34,
    fontWeight: '800',
    color: '#DC2626',
    textAlign: 'center',
  },
  pageSubtitle: {
    color: '#444',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 14,
    lineHeight: 24,
    maxWidth: 320,
  },
  sheetOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'flex-end',
  },
  sheetBackdrop: {
    flex: 1,
  },
  sheet: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 28,
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  sheetTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#DC2626',
  },
  sheetContent: {
    paddingBottom: 20,
  },
  sheetItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 16,
    backgroundColor: '#F5F5F5',
    marginBottom: 12,
  },
  sheetItemActive: {
    backgroundColor: '#DC2626',
  },
  sheetItemText: {
    marginLeft: 12,
    fontSize: 15,
    fontWeight: '700',
    color: '#333',
  },
  sheetItemTextActive: {
    color: '#fff',
  },
  sheetLogout: {
    marginTop: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 14,
    borderRadius: 16,
    backgroundColor: '#DC2626',
  },
  sheetLogoutText: {
    marginLeft: 10,
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
  },
});
