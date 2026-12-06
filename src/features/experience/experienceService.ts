import type { ExperienceDefinition } from './experienceTypes';
import { getExperiences } from '../../mock/mockBackend';

const API_URL = 'https://your-api-url.com/experiences';

export const fetchExperienceData = async (): Promise<
  ExperienceDefinition[]
> => {
  try {
    // First try real API
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error('API failed');
    }

    const responseData = await response.json();

    // Check response length
    if (responseData.experiences?.length > 0) {
      return responseData.experiences;
    }

    console.log('Empty API response. Loading mock data.');
  } catch (error) {
    console.log('API error. Loading mock data.');
  }

  // Fallback to mock API
  const mockResponse = await getExperiences();

  return mockResponse.experiences;
};
