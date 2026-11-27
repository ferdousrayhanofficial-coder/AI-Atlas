import type {
  AtlasCategory,
  BilingualText,
  DivisionId,
  FeatureDetail,
  LearningLevel,
  SubcategoryItem,
} from './types';

export interface CompactFeatureInput {
  id: string;
  title_bn: string;
  title_en: string;
  desc_bn: string;
  desc_en: string;
  use_bn: string;
  use_en: string;
  how_bn: string;
  how_en: string;
  example_bn?: string;
  example_en?: string;
  prompt_bn?: string;
  prompt_en?: string;
  output_bn?: string;
  output_en?: string;
  tools?: string[];
  level?: LearningLevel;
}

export interface CompactCategoryInput {
  id: string;
  division: DivisionId;
  title_bn: string;
  title_en: string;
  short_bn: string;
  short_en: string;
  what_bn: string;
  what_en: string;
  how_bn: string;
  how_en: string;
  icon: string;
  color: string;
  level: LearningLevel;
  tools: string[];
  use_cases: [string, string][];
  examples: [string, string][];
  professions: [string, string][];
  practical_bn: string;
  practical_en: string;
  beginner_guide: [string, string][];
  advanced_topics: [string, string][];
  limitations: [string, string][];
  related_topics: string[];
  subfeatures: CompactFeatureInput[];
  // Optional extras
  problems_solved?: [string, string][];
  automated_tasks?: [string, string][];
  human_assistance?: [string, string];
  future_potential?: [string, string];
  linked_capabilities?: string[];
  linked_industries?: string[];
  linked_specialized?: string[];
  sample_prompt?: [string, string];
  output_example?: [string, string];
  content_role?: [string, string];
  track_group?: AtlasCategory['track_group'];
}

const bt = (bn: string, en: string): BilingualText => ({ bn, en });

export function buildCategory(input: CompactCategoryInput): AtlasCategory {
  const subcategories: SubcategoryItem[] = input.subfeatures.map((sf) => ({
    id: `${input.id}__${sf.id}`,
    title_bn: sf.title_bn,
    title_en: sf.title_en,
    description: bt(sf.desc_bn, sf.desc_en),
    key_uses: bt(sf.use_bn, sf.use_en),
    how_to_use: bt(sf.how_bn, sf.how_en),
    featureIds: [`feat_${input.id}_${sf.id}`],
  }));

  const features: FeatureDetail[] = input.subfeatures.map((sf, idx) => {
    const nextItem = input.subfeatures[(idx + 1) % input.subfeatures.length];
    return {
      id: `feat_${input.id}_${sf.id}`,
      slug: `${input.id}-${sf.id}`,
      parentCategoryId: input.id,
      title_bn: sf.title_bn,
      title_en: sf.title_en,
      short_description: bt(sf.desc_bn, sf.desc_en),
      what_it_does: bt(sf.use_bn, sf.use_en),
      uses: [
        bt(sf.use_bn, sf.use_en),
        bt(
          `${input.title_bn} কাজের গতি বাড়ানো এবং মানসম্মত খসড়া বা ফলাফল তৈরি করা।`,
          `Accelerating ${input.title_en} workflows with structured, repeatable drafts and outputs.`
        ),
      ],
      examples: [
        bt(
          sf.example_bn || `${sf.title_bn} ব্যবহার করে বাস্তব প্রজেক্টের জন্য দ্রুত কার্যকর আউটপুট তৈরি করা।`,
          sf.example_en || `Applying ${sf.title_en} to produce practical project outputs quickly.`
        ),
      ],
      tools: sf.tools && sf.tools.length > 0 ? sf.tools : input.tools.slice(0, 4),
      workflow_steps: [
        bt(
          `১. লক্ষ্য নির্ধারণ: ${sf.title_bn}-এর মাধ্যমে কী ফলাফল চান তা পরিষ্কারভাবে লিখুন।`,
          `1. Define Objective: Specify the exact goal you want from ${sf.title_en}.`
        ),
        bt(
          `২. ইনপুট ও নির্দেশনা: ${sf.how_bn}`,
          `2. Provide Context & Input: ${sf.how_en}`
        ),
        bt(
          `৩. যাচাই ও পরিমার্জন: প্রাপ্ত আউটপুটের তথ্য, মান ও প্রাসঙ্গিকতা নিজ হাতে যাচাই করে চূড়ান্ত করুন।`,
          `3. Review & Refine: Verify accuracy, quality, and relevance before finalizing.`
        ),
      ],
      sample_prompt: bt(
        sf.prompt_bn ||
          `আমি "${sf.title_bn}" (${sf.title_en}) বিষয়ে কাজ করছি। একজন শিক্ষানবিশের জন্য ধাপে ধাপে একটি বাস্তব উদাহরণ ও কাঠামো তৈরি করে দাও।`,
        sf.prompt_en ||
          `I am working on "${sf.title_en}". Create a clear, step-by-step practical template and example tailored for real-world use.`
      ),
      expected_output: bt(
        sf.output_bn ||
          `একটি সুগঠিত কাঠামো, মূল পয়েন্টসমূহ এবং প্রয়োগযোগ্য বাস্তব ফলাফল যা সরাসরি সম্পাদনা করে ব্যবহার করা যায়।`,
        sf.output_en ||
          `A structured blueprint, actionable key elements, and ready-to-refine practical output.`
      ),
      limitations: bt(
        input.limitations[0]?.[0] ||
          `ফলাফল সরাসরি চূড়ান্ত ধরে নেবেন না; তথ্য যাচাই ও মানুষের সম্পাদনা অপরিহার্য।`,
        input.limitations[0]?.[1] ||
          `Always verify outputs carefully; human judgment and fact-checking remain essential.`
      ),
      related_topic_ids: input.related_topics,
      learning_path_next: bt(
        nextItem && nextItem.id !== sf.id
          ? `এরপর শিখুন: ${nextItem.title_bn} (${nextItem.title_en})`
          : `এরপর সম্পর্কিত বিভাগে গিয়ে বাস্তব ওয়ার্কফ্লো অনুশীলন করুন।`,
        nextItem && nextItem.id !== sf.id
          ? `Next step: Explore ${nextItem.title_en}`
          : `Next step: Apply this inside a Practical AI Workflow.`
      ),
      learning_level: sf.level || input.level,
    };
  });

  return {
    id: input.id,
    slug: input.id,
    division: input.division,
    title_bn: input.title_bn,
    title_en: input.title_en,
    short_description: bt(input.short_bn, input.short_en),
    full_description: bt(input.what_bn, input.what_en),
    what_it_is: bt(input.what_bn, input.what_en),
    how_it_works: bt(input.how_bn, input.how_en),
    icon: input.icon,
    color: input.color,
    parent_id: input.division,
    subcategories,
    features,
    use_cases: input.use_cases.map(([bn, en]) => bt(bn, en)),
    examples: input.examples.map(([bn, en]) => bt(bn, en)),
    industries_or_professions: input.professions.map(([bn, en]) => bt(bn, en)),
    tools: input.tools,
    practical_example: bt(input.practical_bn, input.practical_en),
    beginner_guide: input.beginner_guide.map(([bn, en]) => bt(bn, en)),
    advanced_topics: input.advanced_topics.map(([bn, en]) => bt(bn, en)),
    limitations: input.limitations.map(([bn, en]) => bt(bn, en)),
    related_topics: input.related_topics,
    learning_level: input.level,
    last_updated: '2026-11',
    problems_solved: input.problems_solved?.map(([bn, en]) => bt(bn, en)),
    automated_tasks: input.automated_tasks?.map(([bn, en]) => bt(bn, en)),
    human_assistance: input.human_assistance ? bt(input.human_assistance[0], input.human_assistance[1]) : undefined,
    future_potential: input.future_potential ? bt(input.future_potential[0], input.future_potential[1]) : undefined,
    linked_capabilities: input.linked_capabilities,
    linked_industries: input.linked_industries,
    linked_specialized: input.linked_specialized,
    sample_prompt: input.sample_prompt ? bt(input.sample_prompt[0], input.sample_prompt[1]) : undefined,
    output_example: input.output_example ? bt(input.output_example[0], input.output_example[1]) : undefined,
    content_role: input.content_role ? bt(input.content_role[0], input.content_role[1]) : undefined,
    track_group: input.track_group,
  };
}
