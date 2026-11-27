export type Language = 'bn' | 'en';

export type DivisionId = 'capabilities' | 'industries' | 'specialized' | 'content-creation';

export type LearningLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export interface BilingualText {
  bn: string;
  en: string;
}

export interface FeatureDetail {
  id: string;
  slug: string;
  parentCategoryId: string;
  title_bn: string;
  title_en: string;
  short_description: BilingualText;
  what_it_does: BilingualText;
  uses: BilingualText[];
  examples: BilingualText[];
  tools: string[];
  workflow_steps: BilingualText[];
  sample_prompt: BilingualText;
  expected_output: BilingualText;
  limitations: BilingualText;
  related_topic_ids: string[];
  learning_path_next: BilingualText;
  learning_level: LearningLevel;
}

export interface SubcategoryItem {
  id: string;
  title_bn: string;
  title_en: string;
  description: BilingualText;
  key_uses: BilingualText;
  how_to_use: BilingualText;
  featureIds?: string[];
}

export interface AtlasCategory {
  id: string;
  slug: string;
  division: DivisionId;
  title_bn: string;
  title_en: string;
  short_description: BilingualText;
  full_description: BilingualText;
  what_it_is: BilingualText;
  how_it_works: BilingualText;
  icon: string;
  color: string;
  parent_id: DivisionId;
  subcategories: SubcategoryItem[];
  features: FeatureDetail[];
  use_cases: BilingualText[];
  examples: BilingualText[];
  industries_or_professions: BilingualText[];
  tools: string[];
  practical_example: BilingualText;
  beginner_guide: BilingualText[];
  advanced_topics: BilingualText[];
  limitations: BilingualText[];
  related_topics: string[];
  learning_level: LearningLevel;
  last_updated: string;
  // Industry & Specialized extras
  problems_solved?: BilingualText[];
  automated_tasks?: BilingualText[];
  human_assistance?: BilingualText;
  future_potential?: BilingualText;
  linked_capabilities?: string[];
  linked_industries?: string[];
  linked_specialized?: string[];
  // Content creation extras
  sample_prompt?: BilingualText;
  output_example?: BilingualText;
  content_role?: BilingualText;
  track_group?: 'Strategy' | 'Text' | 'Image' | 'Voice' | 'Audio' | 'Music' | 'Video' | '3D & CGI' | 'Animation' | 'VFX' | 'Web & Design' | 'Growth & Ops';
}

export interface AiSystemApproach {
  id: string;
  title_bn: string;
  title_en: string;
  summary: BilingualText;
  how_it_works: BilingualText;
  key_difference: BilingualText;
  examples: BilingualText[];
  related_capability_ids: string[];
  icon: string;
  accent: string;
}

export interface WorkflowSubStep {
  id: string;
  title_bn: string;
  title_en: string;
  detail: BilingualText;
}

export interface WorkflowStep {
  id: string;
  stepNumber: number;
  phase: 'planning' | 'scripting' | 'production' | 'post' | 'launch';
  phaseLabel: BilingualText;
  title_bn: string;
  title_en: string;
  short_goal: BilingualText;
  why_needed: BilingualText;
  what_is_done: BilingualText;
  ai_category_ids: string[];
  tools: string[];
  input_needed: BilingualText;
  output_created: BilingualText;
  how_to_execute: BilingualText[];
  sample_prompt: BilingualText;
  practical_example: BilingualText;
  sub_branches: WorkflowSubStep[];
}

export interface WorkflowDefinition {
  id: string;
  slug: string;
  title_bn: string;
  title_en: string;
  root_prompt: BilingualText;
  description: BilingualText;
  estimated_outcome: BilingualText;
  steps: WorkflowStep[];
}

export interface GlossaryTerm {
  id: string;
  term_en: string;
  term_bn: string;
  category: string;
  definition: BilingualText;
  example: BilingualText;
  related_category_ids: string[];
}

export interface GoalSuggestion {
  id: string;
  goal_bn: string;
  goal_en: string;
  keywords: string[];
  summary: BilingualText;
  recommended_category_ids: string[];
  recommended_workflow_id?: string;
}

export interface LearningPathStage {
  id: string;
  stageNumber: number;
  level: LearningLevel;
  title_bn: string;
  title_en: string;
  description: BilingualText;
  focus_topics: BilingualText[];
  recommended_ids: string[];
  target_section: string;
}

export interface BookmarkRecord {
  id: string;
  kind: 'category' | 'feature' | 'workflow';
  title_bn: string;
  title_en: string;
  division: string;
  savedAt: number;
}
