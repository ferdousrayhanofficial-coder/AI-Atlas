import { AI_CAPABILITIES } from './capabilities';
import { AI_INDUSTRIES } from './industries';
import { AI_SPECIALIZED_FIELDS } from './specialized';
import { AI_CONTENT_CREATION } from './contentCreation';
import { PRACTICAL_WORKFLOWS } from './workflows';
import {
  AI_SYSTEMS_APPROACHES,
  AI_GLOSSARY,
  GOAL_DISCOVERY_ITEMS,
  LEARNING_PATH_STAGES,
} from './systemsAndGlossary';
import {
  AI_MODELS_CATALOG,
  AI_MODEL_CATEGORIES,
  STUDENT_GOAL_PRESETS,
  filterAiModels,
  getModelById,
  toggleCompareModelIds,
} from './aiModels';
import type { AtlasCategory, DivisionId, FeatureDetail } from './types';

export * from './types';
export * from './aiModels';
export {
  AI_CAPABILITIES,
  AI_INDUSTRIES,
  AI_SPECIALIZED_FIELDS,
  AI_CONTENT_CREATION,
  PRACTICAL_WORKFLOWS,
  AI_SYSTEMS_APPROACHES,
  AI_GLOSSARY,
  GOAL_DISCOVERY_ITEMS,
  LEARNING_PATH_STAGES,
  AI_MODELS_CATALOG,
  AI_MODEL_CATEGORIES,
  STUDENT_GOAL_PRESETS,
  filterAiModels,
  getModelById,
  toggleCompareModelIds,
};

export const ALL_ATLAS_CATEGORIES: AtlasCategory[] = [
  ...AI_CAPABILITIES,
  ...AI_INDUSTRIES,
  ...AI_SPECIALIZED_FIELDS,
  ...AI_CONTENT_CREATION,
];

const CATEGORY_MAP = new Map<string, AtlasCategory>(
  ALL_ATLAS_CATEGORIES.map((item) => [item.id, item])
);

const FEATURE_MAP = new Map<string, FeatureDetail>();
for (const cat of ALL_ATLAS_CATEGORIES) {
  for (const feat of cat.features) {
    FEATURE_MAP.set(feat.id, feat);
  }
}

export function getCategoryById(id: string): AtlasCategory | undefined {
  return CATEGORY_MAP.get(id);
}

export function getFeatureById(id: string): FeatureDetail | undefined {
  return FEATURE_MAP.get(id);
}

export function getCategoriesByDivision(division: DivisionId): AtlasCategory[] {
  switch (division) {
    case 'capabilities':
      return AI_CAPABILITIES;
    case 'industries':
      return AI_INDUSTRIES;
    case 'specialized':
      return AI_SPECIALIZED_FIELDS;
    case 'content-creation':
      return AI_CONTENT_CREATION;
  }
}

export const DIVISION_META: Record<
  DivisionId,
  {
    id: DivisionId;
    title_bn: string;
    title_en: string;
    short_bn: string;
    short_en: string;
    countLabel: string;
    color: string;
  }
> = {
  capabilities: {
    id: 'capabilities',
    title_bn: 'প্রযুক্তিগত সক্ষমতা',
    title_en: 'AI Capabilities',
    short_bn: 'AI কী কী ধরনের কাজ করতে পারে',
    short_en: 'What AI can technically do',
    countLabel: '25+',
    color: '#16A34A',
  },
  industries: {
    id: 'industries',
    title_bn: 'শিল্প ও ব্যবহারক্ষেত্র',
    title_en: 'Industry Applications',
    short_bn: 'পৃথিবীর কোন কোন শিল্প ও পেশায় AI ব্যবহৃত হয়',
    short_en: 'Where AI is applied across global industries',
    countLabel: '22+',
    color: '#059669',
  },
  specialized: {
    id: 'specialized',
    title_bn: 'বিশেষায়িত ক্ষেত্র',
    title_en: 'Specialized Fields',
    short_bn: 'বিশেষায়িত বিজ্ঞান, গবেষণা ও ডোমেইন প্রয়োগ',
    short_en: 'Deep scientific & domain-specialized disciplines',
    countLabel: '15+',
    color: '#065F46',
  },
  'content-creation': {
    id: 'content-creation',
    title_bn: 'AI ফর কনটেন্ট ক্রিয়েশন',
    title_en: 'AI for Content Creation',
    short_bn: 'কনটেন্ট তৈরির প্রতিটি ধাপে AI-এর ব্যবহার',
    short_en: 'Dedicated practical track for modern creators',
    countLabel: '21+',
    color: '#15803D',
  },
};
