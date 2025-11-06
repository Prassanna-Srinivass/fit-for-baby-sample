import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Dimensions, Platform } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { FontAwesome5, MaterialIcons, Feather, Ionicons } from '@expo/vector-icons';

// Determine if running on web (for styling adjustments)
const isWeb = Platform.OS === 'web';
const { width: screenWidth } = Dimensions.get('window'); // Renamed 'width' to 'screenWidth' to avoid conflict with 'width' in logoSize calculation

// Calculate responsive logo size
const logoWidth = isWeb ? Math.min(screenWidth * 0.5, 350) : Math.min(screenWidth * 0.85, 200); // Adjusted max width for mobile header
const logoHeight = isWeb ? Math.min(screenWidth * 0.15, 100) : Math.min(screenWidth * 0.25, 60); // Adjusted height proportionally

const DashboardScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      {/* Logo Section */}
      <View style={styles.logoContainer}>
        <Image
          source={require('../assets/logos/logo-icon.svg')} // Path to your logo
          style={[styles.logo, { width: logoWidth, height: logoHeight }]} // Apply responsive dimensions
          contentFit="contain"
        />
      </View>

      {/* Header Section */}
      <View style={styles.header}>
        <Feather name="bell" size={24} color="#64748b" style={styles.headerIcon} />
        <Ionicons name="person-circle-outline" size={30} color="#64748b" style={styles.headerIcon} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.contentWrapper}>
          {/* Welcome Card Section */}
          <LinearGradient
            colors={['#1e88e5', '#1565c0']} // Blue gradient for the welcome card
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.welcomeCard}
          >
            <Text style={styles.welcomeGreeting}>Hi Sundar,</Text>
            <View style={styles.profileSection}>
              <Image
                source={require('../assets/images/male_avatar.png')} // Corrected path
                style={styles.profileImage}
                contentFit="cover"
              />
              {/* Camera Icon Overlay */}
              <View style={styles.cameraIconOverlay}>
                <Feather name="camera" size={14} color="#fff" />
              </View>
            </View>
            <Text style={styles.welcomeMessage}>We wish you have a good day</Text>
          </LinearGradient>

          {/* Activity Cards Section */}
          <View style={styles.activityCardsContainer}>
            {/* Exercise Card */}
            <TouchableOpacity style={styles.activityCardYellow}>
              <Image
                source={require('../assets/images/malerun.png')} // Corrected path
                style={styles.activityCardImage}
                contentFit="contain"
              />
              <View>
                <Text style={styles.activityCardTitle}>Exercise Time</Text>
                <Text style={styles.activityCardSubtitle}>5:30 PM</Text>
              </View>
            </TouchableOpacity>

            {/* Appointment Card */}
            <TouchableOpacity style={styles.activityCardPink}>
                <Image
                source={require('../assets/images/appointment.png')} // Corrected path
                style={styles.activityCardImage}
                contentFit="contain"
              />
              <View>
                <Text style={styles.activityCardTitle}>Next Appointent</Text>
                <Text style={styles.activityCardSubtitle}>15/10/2025</Text>
              </View>
            </TouchableOpacity>
          </View>

          {/* Focus Card */}
          <TouchableOpacity style={styles.focusCard}>
            <Image
              source={require('../assets/images/meal.jpg')} // Corrected path
              style={styles.focusCardImage}
              contentFit="cover"
            />
            <View style={styles.focusTextContainer}>
              <Text style={styles.focusTitle}>Food</Text>
              <Text style={styles.focusSubtitle}>Healthy and Tasty</Text>
            </View>
          </TouchableOpacity>

          {/* Water Intake Card */}
          <TouchableOpacity style={styles.waterIntakeCard}>
            <View style={styles.waterIntakeLeft}>
              <Ionicons name="water-outline" size={24} color="#2196F3" />
              <Text style={styles.waterIntakeText}>Water intake</Text>
            </View>
            <View style={styles.waterIntakeRight}>
              <Text style={styles.waterIntakePercentage}>75%</Text>
              <View style={styles.waterIntakeProgressCircle}>
                <MaterialIcons name="local-drink" size={20} color="#2196F3" />
              </View>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <FontAwesome5 name="heartbeat" size={24} color="#cbd5e1" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="home" size={32} color="#006dab" /> {/* Active icon */}
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <FontAwesome5 name="th-large" size={24} color="#cbd5e1" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Feather name="file-text" size={24} color="#cbd5e1" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingVertical: 20,
  },
  contentWrapper: {
    maxWidth: 500,
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: 24,
  },
  logoContainer: {
    alignItems: 'center',
    paddingTop: Platform.OS === 'android' ? 20 : 40,
    paddingBottom: 0,
    zIndex: 2,
    backgroundColor: '#ffffff',
  },
  logo: {
    // Width and Height are set dynamically in the component
    resizeMode: 'contain',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 10,
    paddingBottom: 10,
    backgroundColor: '#fff',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    position: 'relative',
    zIndex: 1,
  },
  headerIcon: {
    marginLeft: 15,
  },
  welcomeCard: {
    width: '100%',
    height: 220,
    borderRadius: 30,
    padding: 20,
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
    position: 'relative',
    top: 0,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,
  },
  welcomeGreeting: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 5,
    marginTop: 0,
  },
  profileSection: {
    position: 'absolute',
    right: 20,
    top: 20,
    alignItems: 'center',
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 3,
    borderColor: '#fff',
  },
  cameraIconOverlay: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#1976D2',
    borderRadius: 15,
    padding: 5,
    borderWidth: 2,
    borderColor: '#fff',
  },
  welcomeMessage: {
    fontSize: 18,
    color: '#ffffff',
    marginTop: -50,
  },
  activityCardsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 20,
    marginTop: 20,
  },
  activityCardYellow: {
    width: '48%',
    backgroundColor: '#ffeb3b',
    borderRadius: 15,
    padding: 15,
    height: 160,
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  activityCardPink: {
    width: '48%',
    backgroundColor: '#f8bbd0',
    borderRadius: 15,
    padding: 15,
    height: 160,
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  activityCardImage: {
    width: 80,
    height: 80,
  },
  activityCardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  activityCardSubtitle: {
    fontSize: 14,
    color: '#666',
  },
  focusCard: {
    width: '100%',
    height: 180,
    borderRadius: 15,
    overflow: 'hidden',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
    position: 'relative',
  },
  focusCardImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    top: 0,
    left: 0,
  },
  focusTextContainer: {
    position: 'absolute',
    bottom: 15,
    left: 15,
    backgroundColor: 'rgba(255,255,255,0.7)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  focusTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  focusSubtitle: {
    fontSize: 12,
    color: '#666',
  },
  waterIntakeCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    backgroundColor: '#e3f2fd',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  waterIntakeLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  waterIntakeText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginLeft: 10,
  },
  waterIntakeRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  waterIntakePercentage: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2196F3',
    marginRight: 10,
  },
  waterIntakeProgressCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#bbdefb',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    height: 70,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 8,
    paddingBottom: Platform.OS === 'ios' ? 10 : 0,
  },
  navItem: {
    padding: 10,
  },
});

export default DashboardScreen;