import React, { useState, useRef } from 'react';
import {
  StyleSheet, Text, View, Image, StatusBar,
  ScrollView, TouchableOpacity, SafeAreaView,
  Animated, ViewStyle, TextStyle, ImageStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// ─────────────────────────────────────────────
// DESIGN PRINCIPLE 1 — UNIFIED
// One token per role. Change primary here and
// it updates everywhere automatically.
// ─────────────────────────────────────────────
const C = {
  primary:     '#06AED5',   // Wayve blue — one source of truth
  primaryDark: '#013a63',   // pressed / text on light
  surface:     '#FFFFFF',
  background:  '#F4F7F9',
  text:        '#1A2A3A',   // WCAG AA on white
  textMuted:   '#4A5568',   // WCAG AA on white (not #999 — too light)
  border:      '#E2E8F0',
  free:        '#22C55E',
  header:      '#2a9d8f', 
};

// Spacing scale — 4 values only (8 / 16 / 24 / 32)
const S = { xs: 8, sm: 16, md: 24, lg: 32 };

// ─────────────────────────────────────────────
// TYPES
// ─────────────────────────────────────────────
interface Event {
  id: number;
  title: string;
  category: string;
  date: string;
  time: string;
  location: string;
  price: string;
  imageURL: string;
}

interface NavItem {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
}

// ─────────────────────────────────────────────
// DATA  (will move to data/events.ts next step)
// ─────────────────────────────────────────────
const INTERESTS = [
  'All', 'Sports', 'Arts & Craft', 'Community', 'Culture',
  'Fitness', 'Fetes', 'Anime', 'Concerts', 'Book & Leisure',
  'Religion', 'Theatre',
];

const EVENTS: Event[] = [
  {
    id: 1,
    title: 'St Josephs 5K Run',
    category: 'Sports',
    date: 'THU, APR 8',
    time: '7:00 AM',
    location: 'St Joseph, Port of Spain',
    price: 'Free',
    imageURL: 'https://images.unsplash.com/photo-1571008887538-b36bb32f4571?w=600&q=80',
  },
  {
    id: 2,
    title: 'Morning Yoga Session',
    category: 'Fitness',
    date: 'SAT, APR 11',
    time: '11:00 AM – 1:30 PM',
    location: 'St James, Port of Spain',
    price: '$36',
    imageURL: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=80',
  },
  {
    id: 3,
    title: 'Sisters Book Club',
    category: 'Book & Leisure',
    date: 'SAT, NOV 15',
    time: '11:00 AM – 6:00 PM',
    location: 'D Cafe, San Fernando',
    price: 'Free',
    imageURL: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&q=80',
  },

  {id:4,
    title: 'Art in the Park',
    category: 'Arts & Craft',
    date: 'Sun, April 26th',
    time: '10:00 AM - 4:00 PM',
    location: 'Queen’s Park Savannah, Port of Spain',
    price: '150.00',
    imageURL: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600&q=80',
  }
];


const NAV_ITEMS: NavItem[] = [
  { icon: 'home',            label: 'Home'     },
  { icon: 'search',          label: 'Discover' },
  { icon: 'calendar',        label: 'Events'   },
  { icon: 'heart',           label: 'Saved'    },
  { icon: 'person',          label: 'Profile'  },
];

// ─────────────────────────────────────────────
// DESIGN PRINCIPLE 3 — ICONIC
// AnimatedCard: a small spring animation on press
// gives physical feedback — the card "dips" when
// tapped, communicating it is interactive.
// This is the Conversational principle in action.
// ─────────────────────────────────────────────
function AnimatedCard({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: ViewStyle;
}) {
  // useRef holds a value that persists across renders
  // without causing a re-render itself — perfect for
  // animation values.
  const scale = useRef(new Animated.Value(1)).current;

  const onPressIn = () =>
    Animated.spring(scale, {
      toValue: 0.97,
      useNativeDriver: true,   // runs on UI thread — silky smooth
    }).start();

  const onPressOut = () =>
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
    }).start();

  return (
    <Animated.View style={[style, { transform: [{ scale }] }]}>
      <TouchableOpacity
        activeOpacity={1}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
      >
        {children}
      </TouchableOpacity>
    </Animated.View>
  );
}

// ─────────────────────────────────────────────
// ROOT COMPONENT
// ─────────────────────────────────────────────
export default function App(): React.JSX.Element {
  const [selectedInterest, setSelectedInterest] = useState<string>('All');
  const [activeNav, setActiveNav] = useState<string>('Home');

  // DESIGN PRINCIPLE 1 — UNIFIED (filter is now wired)
  // This is what useState is for — derived UI from state.
  // When selectedInterest changes, filteredEvents recalculates
  // automatically before the next render.
  const filteredEvents =
    selectedInterest === 'All'
      ? EVENTS
      : EVENTS.filter((e) => e.category === selectedInterest);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={C.header} />

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {/* ── HEADER ── */}
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <View>
              <Text style={styles.logo}>Finda </Text> 
              <Text style={styles.tagline}>
                Never miss out on an event again. Discover and join a Community today.
              </Text>
            </View>
            {/* DESIGN PRINCIPLE 2 — UNIVERSAL  
                Notification bell — clear purpose, large tap target */}
            <TouchableOpacity style={styles.bellBtn} activeOpacity={0.7}>
              <Ionicons name="notifications-outline" size={22} color="#fff" />
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.searchBar} activeOpacity={0.8}>
            <Ionicons name="search-outline" size={18} color={C.textMuted} />
            <Text style={styles.searchText}>Search events, activities...</Text>
          </TouchableOpacity>
        </View>

        {/* ── INTEREST CHIPS ── */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Interests</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chipsRow}
          >
            {INTERESTS.map((interest) => {
              const active = selectedInterest === interest;
              return (
                <TouchableOpacity
                  key={interest}
                  onPress={() => setSelectedInterest(interest)}
                  activeOpacity={0.75}
                  style={[styles.chip, active && styles.chipActive]}
                >
                  <Text style={[styles.chipText, active && styles.chipTextActive]}>
                    {interest}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* ── EVENTS ── */}
        <View style={styles.section}>
          <View style={styles.sectionRow}>
            <Text style={styles.sectionTitle}>
              {selectedInterest === 'All' ? 'Upcoming Events' : selectedInterest}
            </Text>
            <Text style={styles.seeAll}>See all</Text>
          </View>

          {filteredEvents.length === 0 ? (
            // DESIGN PRINCIPLE 2 — UNIVERSAL
            // Empty state: never leave a blank screen.
            // Tell the user what happened and what to do.
            <View style={styles.emptyState}>
              <Ionicons name="calendar-outline" size={40} color={C.border} />
              <Text style={styles.emptyTitle}>No events yet</Text>
              <Text style={styles.emptyText}>
                No {selectedInterest} events right now.{'\n'}Check back soon!
              </Text>
            </View>
          ) : (
            filteredEvents.map((event) => (
              // AnimatedCard wraps each card for spring press feedback
              <AnimatedCard key={event.id} style={styles.card}>
                <Image
                  source={{ uri: event.imageURL }}
                  style={styles.cardImage}
                  resizeMode="cover"
                />

                {/* Category badge — absolute over image */}
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{event.category}</Text>
                </View>

                <View style={styles.cardBody}>
                  <Text style={styles.cardTitle}>{event.title}</Text>

                  {/* Date row */}
                  <View style={styles.infoRow}>
                    <Ionicons name="calendar-outline" size={13} color={C.primary} />
                    <Text style={styles.infoText}>{event.date}</Text>
                  </View>

                  {/* Time row */}
                  <View style={styles.infoRow}>
                    <Ionicons name="time-outline" size={13} color={C.primary} />
                    <Text style={styles.infoText}>{event.time}</Text>
                  </View>

                  {/* Location row */}
                  <View style={styles.infoRow}>
                    <Ionicons name="location-outline" size={13} color={C.primary} />
                    <Text style={styles.infoText}>{event.location}</Text>
                  </View>

                  {/* DESIGN PRINCIPLE 3 — ICONIC
                      The primary action is a real button, not a text link.
                      It is impossible to miss. */}
                  <View style={styles.cardFooter}>
                    <Text
                      style={[
                        styles.price,
                        event.price === 'Free' && styles.priceFree,
                      ]}
                    >
                      {event.price}
                    </Text>
                    <TouchableOpacity
                      style={styles.joinBtn}
                      activeOpacity={0.8}
                    >
                      <Text style={styles.joinBtnText}>View Details</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </AnimatedCard>
            ))
          )}
        </View>
      </ScrollView>

      {/* ── BOTTOM NAV ──
          DESIGN PRINCIPLE 2 — UNIVERSAL
          Active state is now visible. Tap targets are 48pt. */}
      <View style={styles.bottomNav}>
        {NAV_ITEMS.map((item) => {
          const active = activeNav === item.label;
          return (
            <TouchableOpacity
              key={item.label}
              style={styles.navItem}
              onPress={() => setActiveNav(item.label)}
              activeOpacity={0.7}
            >
              <Ionicons
                name={active ? item.icon : (`${item.icon}-outline` as keyof typeof Ionicons.glyphMap)}
                size={24}
                color={active ? C.primary : C.textMuted}
              />
              <Text style={[styles.navText, active && styles.navTextActive]}>
                {item.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </SafeAreaView>
  );
}

// ─────────────────────────────────────────────
// STYLES — using C and S tokens throughout
// ─────────────────────────────────────────────
interface Styles {
  safeArea: ViewStyle; scrollView: ViewStyle;
  header: ViewStyle; headerTop: ViewStyle;
  logo: TextStyle; tagline: TextStyle;
  bellBtn: ViewStyle; searchBar: ViewStyle; searchText: TextStyle;
  section: ViewStyle; sectionRow: ViewStyle;
  sectionTitle: TextStyle; seeAll: TextStyle;
  chipsRow: ViewStyle; chip: ViewStyle; chipActive: ViewStyle;
  chipText: TextStyle; chipTextActive: TextStyle;
  card: ViewStyle; cardImage: ImageStyle; badge: ViewStyle;
  badgeText: TextStyle; cardBody: ViewStyle; cardTitle: TextStyle;
  infoRow: ViewStyle; infoText: TextStyle;
  cardFooter: ViewStyle; price: TextStyle; priceFree: TextStyle;
  joinBtn: ViewStyle; joinBtnText: TextStyle;
  emptyState: ViewStyle; emptyTitle: TextStyle; emptyText: TextStyle;
  bottomNav: ViewStyle; navItem: ViewStyle;
  navText: TextStyle; navTextActive: TextStyle;
}

const styles = StyleSheet.create<Styles>({
  safeArea:   { flex: 1, backgroundColor: C.background },
  scrollView: { flex: 1 },

  // Header
  header: {
    backgroundColor: C.header,
    paddingTop: S.sm,
    paddingHorizontal: S.sm,
    paddingBottom: S.md,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: S.sm,
  },
  logo: {
    fontSize: 40,
    fontWeight: '800',
    color: '#fff',
    letterSpacing: -1,
  },
  tagline: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.85)',
    marginTop: 2,
  },
  bellBtn: {
    width: 44, height: 44,         // UNIVERSAL: minimum touch target
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: C.surface,
    borderRadius: 12,
    paddingHorizontal: S.sm,
    paddingVertical: 12,
    gap: S.xs,
  },
  searchText: { fontSize: 15, color: C.textMuted, flex: 1 },

  // Sections
  section:      { marginTop: S.md, paddingHorizontal: S.sm },
  sectionRow:   { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: C.text },
  seeAll:       { fontSize: 13, color: C.primary, fontWeight: '600' },

  // Chips
  chipsRow:        { gap: S.xs, paddingBottom: 4 },
  chip:            { paddingHorizontal: S.sm, paddingVertical: S.xs, borderRadius: 20, borderWidth: 1.5, borderColor: C.primaryDark, backgroundColor: C.surface },
  chipActive:      { backgroundColor: C.primaryDark, borderColor: C.primaryDark },
  chipText:        { fontSize: 13, fontWeight: '500', color: C.primaryDark },
  chipTextActive:  { color: '#fff' },

  // Cards
  card: {
    backgroundColor: C.surface,
    borderRadius: 16,
    marginBottom: S.sm,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  cardImage: { width: '100%', height: 180 },
  badge: {
    position: 'absolute', top: 12, right: 12,
    backgroundColor: C.primaryDark,
    paddingHorizontal: 10, paddingVertical: 4,
    borderRadius: 8,
  },
  badgeText:  { fontSize: 11, fontWeight: '700', color: '#fff' },
  cardBody:   { padding: S.sm },
  cardTitle:  { fontSize: 16, fontWeight: '700', color: C.text, marginBottom: S.xs },
  infoRow:    { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 5 },
  infoText:   { fontSize: 13, color: C.textMuted },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 12, paddingTop: 12, borderTopWidth: 0.5, borderTopColor: C.border },
  price:      { fontSize: 15, fontWeight: '700', color: C.text },
  priceFree:  { color: C.free },

  // Join button — ICONIC: a real button, not a text link
  joinBtn:     { backgroundColor: C.primary, paddingHorizontal: S.sm, paddingVertical: S.xs, borderRadius: 20 },
  joinBtnText: { fontSize: 13, fontWeight: '700', color: '#fff' },

  // Empty state
  emptyState: { alignItems: 'center', paddingVertical: 40, gap: 10 },
  emptyTitle: { fontSize: 16, fontWeight: '600', color: C.text },
  emptyText:  { fontSize: 14, color: C.textMuted, textAlign: 'center', lineHeight: 22 },

  // Bottom nav — UNIVERSAL: 48pt touch targets, active state visible
  bottomNav: {
    flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center',
    backgroundColor: C.surface,
    paddingVertical: 10, paddingBottom: 20,
    borderTopWidth: 0.5, borderTopColor: C.border,
    position: 'absolute', bottom: 0, left: 0, right: 0,
  },
  navItem:       { alignItems: 'center', minWidth: 48, minHeight: 48, justifyContent: 'center' },
  navText:       { fontSize: 11, color: C.textMuted, marginTop: 2 },
  navTextActive: { color: C.primary, fontWeight: '600' },
});

