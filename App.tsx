import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image, 
  StatusBar,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  ViewStyle,
  TextStyle,
  ImageStyle,  
} from 'react-native';

/**
 * Wayve Root Component
 * Using React.JSX.Element for explicit TypeScript return typing.
 */
export default function App(): React.JSX.Element {

  // User interests data
  const interests = [
  'All',
  'Sports',
  'Arts & Craft',
  'Community',
  'Culture',
  'Fitness',
  'Fetes',
  'Anime',
  'Concerts',
  'Book & Leisure',
  'Religion',
  'Theatre',
];     

  // Events data 
  const events = [
    {
      id: 1,
      title: ' St Josephs 5K Run',
      category: 'Running',
      date: 'THU, APR 8th',
      time: '7:AM',
      location: 'St Joseph, Port of Spain',
      price: '',
      imageURL:'https://runtheday.com/_next/image/?url=https%3A%2F%2F24032640.fs1.hubspotusercontent-na1.net%2Fhubfs%2F24032640%2FUntitled%2520design.jpg&w=3840&q=75', 
    },
    {
      id: 2,
      title: 'Yoga Session',
      category: 'Health & Wellness',
      date: 'SAT, APR 11th',
      time: '11:00AM - 1:30PM',
      location: 'St James, Port of Spain',
      price: '$36',
      imageURL:'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/11/1c/94/49/linda-malone-visits-the.jpg?w=900&h=500&s=1',
    },



    {
      id: 3,
      title: 'Sisters Book Club Meetup',
      category: 'Reading&Leisure',
      date: 'SAT, NOV 15',
      time: '11:00AM - 6:00PM',
      location: 'D Cafe, San Fernando',
      description:' Reserve a spot today limited spaces available',
      price: 'Free',
      imageURL:'https://www.refinery29.com/images/11674631.jpg?crop=40%3A21',
    },
  ]; 

  // Helper to get category color
  const getCategoryColor = (category: string): string => {
    const colors: Record<string, string> = {
      Running: '#4CAF50',
      'Martial Arts': '#FF9800',
      'Reading&Leisure': '#9C27B0',
      Religion: '#2196F3',
      Outdoors: '#00BCD4',
    };
    return colors[category] || '#06AED5';
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#06AED5" />
      
      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={true}
      >
        {/* Header Section */}
        <View style={styles.header}>
          <Text style={styles.logo}>Wayve</Text>
          <Text style={styles.tagline}>Join the Wayve find your Community and Lime </Text> 

          {/* Search Bar */}
          <TouchableOpacity style={styles.searchContainer}>
            <Text style={styles.searchIcon}>🔍</Text>
            <Text style={styles.searchPlaceholder}>Search events, activities...</Text>
          </TouchableOpacity>
        </View>

        {/* Interests Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Your Interests</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.interestsScroll}
          >
            {interests.map((interest, index) => (
              <TouchableOpacity key={index} style={styles.interestChip}>
                <Text style={styles.interestText}>{interest}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Upcoming Events Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Upcoming Events</Text>

          {events.map((event) => (
            <TouchableOpacity key={event.id} style={styles.eventCard}>
            <Image
            source={{ uri: event.imageURL}} 
            style={styles.eventImage}
            resizeMode="cover" 
              />
              <View style={styles.eventDetails}>
                <View style={styles.eventHeader}>
                  <Text style={styles.eventTitle}>{event.title}</Text>
                  <View style={[styles.categoryBadge, { backgroundColor: getCategoryColor(event.category) }]}>
                    <Text style={styles.categoryText}>{event.category}</Text>
                  </View>
                </View>

                <Text style={styles.eventDate}>{event.date}</Text>

                {event.time ? (
                  <View style={styles.eventInfoRow}>
                    <Text style={styles.eventIcon}>⏰</Text>
                    <Text style={styles.eventInfoText}>{event.time}</Text>
                  </View>
                ) : null}

                {event.location ? (
                  <View style={styles.eventInfoRow}>
                    <Text style={styles.eventIcon}>📍</Text>
                    <Text style={styles.eventInfoText}>{event.location}</Text>
                  </View>
                ) : null}

                {event.price ? (
                  <View style={styles.eventInfoRow}>
                    <Text style={styles.eventIcon}>💰</Text>
                    <Text style={[styles.eventInfoText, event.price === 'Free' && styles.freeText]}>
                      {event.price}
                    </Text>
                  </View>
                ) : null}

                <Text style={styles.detailsButton}>View Details →</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

      

        {/* Bottom padding to ensure content doesn't get cut off */}
        <View style={styles.bottomPadding} />
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>🏠</Text>
          <Text style={styles.navText}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>🔍</Text>
          <Text style={styles.navText}>Discover</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>📅</Text>
          <Text style={styles.navText}>Events</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>❤️</Text>
          <Text style={styles.navText}>Saved</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>👤</Text>
          <Text style={styles.navText}>Profile</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

// Defining the Shape of our Styles for TypeScript
interface Styles {
  safeArea: ViewStyle;
  scrollView: ViewStyle;
  header: ViewStyle;
  logo: TextStyle;
  tagline: TextStyle;
  searchContainer: ViewStyle;
  searchIcon: TextStyle;
  searchPlaceholder: TextStyle;
  section: ViewStyle;
  sectionTitle: TextStyle;
  interestsScroll: ViewStyle;
  interestChip: ViewStyle;
  interestText: TextStyle;
  eventCard: ViewStyle;
  eventDetails: ViewStyle;
  eventHeader: ViewStyle;
  eventTitle: TextStyle;
  categoryBadge: ViewStyle;
  categoryText: TextStyle;
  eventDate: TextStyle;
  eventInfoRow: ViewStyle;
  eventIcon: TextStyle;
  eventInfoText: TextStyle;
  eventImage: ImageStyle; 
  freeText: TextStyle;
  detailsButton: TextStyle;
  banner: ViewStyle;
  bannerContent: ViewStyle;
  bannerTitle: TextStyle;
  bannerSubtitle: TextStyle;
  bannerButton: ViewStyle;
  bannerButtonText: TextStyle;
  bannerIcon: TextStyle;
  bottomPadding: ViewStyle;
  bottomNav: ViewStyle;
  navItem: ViewStyle;
  navIcon: TextStyle;
  navText: TextStyle;
}

const styles = StyleSheet.create<Styles>({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFF', 
  },
  scrollView: {
    flex: 1,
  },
  header: {
    backgroundColor: '#0077b6', 
    paddingTop: 20,
    paddingHorizontal: 20,
    paddingBottom: 30,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  logo: {
    fontSize: 42,
    fontWeight: '700',
    color: '#7BCEF6',    
    letterSpacing: -1,
    marginBottom: 8,
  },
  tagline: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.95)',
    marginBottom: 24,
    fontWeight: '500',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  searchIcon: {
    fontSize: 18,
    marginRight: 12,
    color: '#999',
  },
  searchPlaceholder: {
    fontSize: 16,
    color: '#999',
    flex: 1,
  },
  section: {
    marginTop: 24,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
  },
  interestsScroll: {
    flexGrow: 0,
  },
  interestChip: {
    backgroundColor: '#457b9d',  
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 25,
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#003049',
  },
  interestText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#edf6f9',  
  },
  eventCard: {
    backgroundColor: '#F0FDFA',      
    borderRadius: 16,
    marginBottom: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  eventDetails: {
    padding: 16,
  },
  eventHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  eventTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    flex: 1,
    marginRight: 8,
  },
  categoryBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  categoryText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#fff',
  },
  eventDate: {
    fontSize: 13,
    color: '#003049',  
    fontWeight: '500',
    marginBottom: 8,
  },
  eventInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  eventIcon: {
    fontSize: 13,
    marginRight: 8,
    color: '#999',
  },
  eventInfoText: {
    fontSize: 13,
    color: '#666',
  },
  freeText: {
    color: '#4CAF50',
    fontWeight: '600',
  },
  detailsButton: {
    marginTop: 10,
    fontSize: 13,
    color: '#023e8a',
    fontWeight: '600',
  },
  banner: {
    backgroundColor: '#1a1a2e',
    marginHorizontal: 20,
    marginTop: 16,
    marginBottom: 8,
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bannerContent: {
    flex: 1,
  },
  bannerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 4,
  },
  bannerSubtitle: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.7)',
    marginBottom: 12,
  },
  bannerButton: {
    backgroundColor: '#0077b6',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  bannerButtonText: {
    fontSize: 12,
    color: '#fff',
    fontWeight: '600',
  },
  bannerIcon: {
    fontSize: 48,
  },
  bottomPadding: {
    height: 80,
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingVertical: 10,
    paddingBottom: 20,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  navItem: {
    alignItems: 'center',
  },
  navIcon: {
    fontSize: 22,
    marginBottom: 4,
  },
  navText: {
    fontSize: 11,
    color: '#666',
  },
    eventImage: {
    width: '100%',
    height: 160,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    }, 
  
}); 