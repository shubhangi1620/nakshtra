import React, { useEffect } from 'react';

import {
  View,
  Text,
  ActivityIndicator,
  FlatList,
  Button,
  StyleSheet,
  SafeAreaView,
} from 'react-native';

import { useAppDispatch, useAppSelector } from '../app/hooks';

import { fetchExperiences } from '../features/experience/experienceSlice';

import type { ExperienceDefinition } from '../features/experience/experienceTypes';

const ExperienceRuntime = () => {
  const dispatch = useAppDispatch();

  const { data, loading, error } = useAppSelector(state => state.experience);

  useEffect(() => {
    dispatch(fetchExperiences());
  }, [dispatch]);

  const getExperienceTitle = (item: ExperienceDefinition) => {
    switch (item.experience) {
      case 'tarot':
        return item.config.title;

      case 'gemstone':
        return 'Gemstone Recommendation';

      case 'consultation':
        return 'Astrologer Consultation';

      default:
        return 'Unknown Experience';
    }
  };

  const handleExperience = (item: ExperienceDefinition) => {
    switch (item.experience) {
      case 'tarot':
        console.log('Tarot:', item.config.sections);
        break;

      case 'gemstone':
        console.log('Gemstone:', item.config.recommendationMode);
        break;

      case 'consultation':
        console.log('Consultation:', item.config.mode);
        break;
    }
  };

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.container}>
        <Text>{error || 'Unable to load experiences'}</Text>
        <Button title="Retry" onPress={() => dispatch(fetchExperiences())} />
      </View>
    );
  }

  const renderItem = ({ item }) => {
    return (
      <View style={styles.card}>
        {item?.error ? (
          <>
          <Text style={styles.title}>{getExperienceTitle(item)}</Text>
          <Text style={styles.subtitle}> {item?.error}</Text>
          </>
       
        ) : (
          <>
            <Text style={styles.title}>{getExperienceTitle(item)}</Text>
            <Text style={styles.subtitle}>Version: {item.version}</Text>
            <Text style={styles.subtitle}>Type: {item.experience}</Text>
            <Button title="Explore" onPress={() => handleExperience(item)} />
          </>
        )}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.container}>
        <Text style={styles.heading}>Available Experiences</Text>

        <FlatList
          data={data.filter(item => item.enabled)}
          keyExtractor={item => `${item.experience}-${item.version}`}
          renderItem={renderItem}
          ListEmptyComponent={<Text>No experiences available</Text>}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  card: {
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    color:'#000'
  },
   subtitle: {
    fontSize: 14,
    color:'#000'
  },
  loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});

export default ExperienceRuntime;
