import type { BackendResponse } from '../features/experience/ExperienceTypes';

export const mockBackendData: BackendResponse = {
  experiences: [
    {
      experience: 'tarot',
      version: 'v1',
      renderer: 'schema',
      enabled: true,
      config: {
        title: 'Advanced Tarot',
        sections: [
          {
            type: 'text',
            title: 'AI Insights',
            value: 'Your personalized reading',
          },
        ],
      },
    },

    {
      experience: 'tarot',
      version: 'v2',
      renderer: 'schema',
      enabled: true,
      config: {
        title: 'Advanced Tarot',
        sections: [
          {
            type: 'text',
            title: 'AI Insights',
            value: 'Your personalized reading',
          },
        ],
      },
    },

    {
      experience: 'gemstone',
      version: 'v2',
      enabled: true,
      error: "Unable to load Experience"
    },

    {
      experience: 'consultation',
      version: 'v1',
      entryPoint: 'chat',
      enabled: true,
      config: {
        mode: 'human_astrologer',
      },
    },
  ],
};

export const getExperiences =
  async (): Promise<BackendResponse> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockBackendData);
      }, 1000);
    });
  };