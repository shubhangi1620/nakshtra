export type ExperienceType = 'tarot' | 'gemstone' | 'consultation';

export type EntryPoint = 'chat';
export type ExperienceVersion = `v${number}`;

export type RendererType = 'schema';

interface BaseExperience {
  experience: ExperienceType;
  version: ExperienceVersion;
  enabled?: boolean;
  entryPoint?: EntryPoint;
  error?:string;
}

export interface TarotConfig {
  title: string;
  sections: {
    type: 'text';
    title: string;
    value: string;
  }[];
}

export interface TarotExperience extends BaseExperience {
  experience: 'tarot';
  version: ExperienceVersion;
  renderer: RendererType;
  config?: TarotConfig;
}

export interface GemstoneConfig {
  recommendationMode: 'personalized' | 'general';
}

export interface GemstoneExperience extends BaseExperience {
  experience: 'gemstone';
  version: ExperienceVersion;
  entryPoint?: EntryPoint;
  config?: GemstoneConfig;
}

export interface ConsultationConfig {
  mode: 'human_astrologer' | 'ai_astrologer';
}

export interface ConsultationExperience extends BaseExperience {
  experience: 'consultation';
  version: ExperienceVersion;
  entryPoint: EntryPoint;
  config: ConsultationConfig;
}

export type ExperienceDefinition =
  | TarotExperience
  | GemstoneExperience
  | ConsultationExperience;

export interface BackendResponse {
  experiences: ExperienceDefinition[];
}
