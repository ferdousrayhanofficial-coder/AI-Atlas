import {
  AI_MODELS_CATALOG,
  ALL_ATLAS_CATEGORIES,
  DIVISION_META,
  GOAL_DISCOVERY_ITEMS,
  PRACTICAL_WORKFLOWS,
  getCategoryById,
} from '../data';
import type { AiModelEntry } from '../data/aiModels';
import type { AtlasCategory, FeatureDetail, GoalSuggestion, WorkflowDefinition } from '../data/types';

export interface SearchHit {
  id: string;
  kind: 'category' | 'feature' | 'workflow' | 'model';
  title_bn: string;
  title_en: string;
  subtitle_bn: string;
  subtitle_en: string;
  path_bn: string;
  path_en: string;
  score: number;
  category?: AtlasCategory;
  feature?: FeatureDetail;
  workflow?: WorkflowDefinition;
  model?: AiModelEntry;
}

export interface SearchResponse {
  query: string;
  matchedGoal: GoalSuggestion | null;
  hits: SearchHit[];
}

export function normalizeText(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function levenshteinDistance(a: string, b: string): number {
  if (a === b) return 0;
  if (a.length === 0) return b.length;
  if (b.length === 0) return a.length;

  const prev = new Array<number>(b.length + 1);
  const curr = new Array<number>(b.length + 1);
  for (let j = 0; j <= b.length; j++) prev[j] = j;

  for (let i = 1; i <= a.length; i++) {
    curr[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
    }
    for (let j = 0; j <= b.length; j++) prev[j] = curr[j];
  }
  return prev[b.length];
}

function tokenFuzzyMatch(token: string, haystackWords: string[]): number {
  if (token.length < 2) return 0;
  let best = 0;
  for (const w of haystackWords) {
    if (w === token) return 10;
    if (w.startsWith(token)) {
      best = Math.max(best, 7);
      continue;
    }
    if (w.includes(token)) {
      best = Math.max(best, 5);
      continue;
    }
    if (token.length >= 4 && Math.abs(w.length - token.length) <= 2) {
      const dist = levenshteinDistance(token, w);
      const maxAllowed = token.length >= 7 ? 2 : 1;
      if (dist <= maxAllowed) {
        best = Math.max(best, dist === 1 ? 4 : 2.5);
      }
    }
  }
  return best;
}

const STOP_WORDS = new Set([
  'আমি', 'একটি', 'করতে', 'চাই', 'বানানো', 'বানাতে', 'তৈরি', 'কীভাবে', 'দিয়ে', 'জন্য', 'কি', 'কী',
  'i', 'want', 'to', 'make', 'create', 'build', 'a', 'an', 'the', 'how', 'with', 'for', 'of', 'and', 'in',
]);

export function matchGoalIntent(rawQuery: string): GoalSuggestion | null {
  const q = normalizeText(rawQuery);
  if (!q) return null;

  let bestGoal: GoalSuggestion | null = null;
  let bestScore = 0;

  for (const goal of GOAL_DISCOVERY_ITEMS) {
    let score = 0;
    for (const kw of goal.keywords) {
      const nkw = normalizeText(kw);
      if (q.includes(nkw)) {
        score += nkw.length >= 5 ? 6 : 4;
      }
    }
    const goalWords = normalizeText(`${goal.goal_bn} ${goal.goal_en}`).split(' ');
    const queryWords = q.split(' ').filter((w) => !STOP_WORDS.has(w));
    for (const qw of queryWords) {
      if (tokenFuzzyMatch(qw, goalWords) >= 5) {
        score += 2;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestGoal = goal;
    }
  }

  return bestScore >= 4 ? bestGoal : null;
}

export function searchAtlas(rawQuery: string, limit = 16): SearchResponse {
  const q = normalizeText(rawQuery);
  if (!q) {
    return { query: rawQuery, matchedGoal: null, hits: [] };
  }

  const matchedGoal = matchGoalIntent(rawQuery);
  const rawTokens = q.split(' ').filter(Boolean);
  const meaningfulTokens = rawTokens.filter((t) => !STOP_WORDS.has(t));
  const tokens = meaningfulTokens.length > 0 ? meaningfulTokens : rawTokens;

  const hits: SearchHit[] = [];

  // 0. Score AI Models Catalog (ChatGPT, Gemini, Claude, Midjourney, etc.)
  for (const model of AI_MODELS_CATALOG) {
    const titleCorpus = normalizeText(`${model.name} ${model.maker}`);
    const bodyCorpus = normalizeText(
      `${model.bestForBadge_bn} ${model.bestForBadge_en} ${model.tagline.bn} ${model.tagline.en} ${model.whyChoose.bn} ${model.whyChoose.en}`
    );
    const titleWords = titleCorpus.split(' ').filter(Boolean);
    const bodyWords = bodyCorpus.split(' ').filter(Boolean);

    let mScore = 0;
    if (titleCorpus.includes(q)) mScore += 32;
    else if (bodyCorpus.includes(q)) mScore += 15;

    for (const tk of tokens) {
      mScore += tokenFuzzyMatch(tk, titleWords) * 2.6;
      mScore += tokenFuzzyMatch(tk, bodyWords) * 0.7;
    }

    if (mScore >= 6) {
      hits.push({
        id: model.id,
        kind: 'model',
        title_bn: `${model.name} (${model.bestForBadge_bn})`,
        title_en: `${model.name} (${model.bestForBadge_en})`,
        subtitle_bn: model.tagline.bn,
        subtitle_en: model.tagline.en,
        path_bn: 'AI / কোন AI কী করে',
        path_en: 'AI / Models & Comparison',
        score: mScore,
        model,
      });
    }
  }

  // 1. Score Categories & Features
  for (const cat of ALL_ATLAS_CATEGORIES) {
    const divMeta = DIVISION_META[cat.division];
    const titleCorpus = normalizeText(`${cat.title_bn} ${cat.title_en}`);
    const bodyCorpus = normalizeText(
      `${cat.short_description.bn} ${cat.short_description.en} ${cat.tools.join(' ')} ${cat.subcategories
        .map((s) => `${s.title_bn} ${s.title_en}`)
        .join(' ')}`
    );
    const titleWords = titleCorpus.split(' ').filter(Boolean);
    const bodyWords = bodyCorpus.split(' ').filter(Boolean);

    let score = 0;
    if (titleCorpus.includes(q)) score += 28;
    else if (bodyCorpus.includes(q)) score += 14;

    for (const tk of tokens) {
      score += tokenFuzzyMatch(tk, titleWords) * 2.2;
      score += tokenFuzzyMatch(tk, bodyWords) * 0.8;
    }

    if (matchedGoal && matchedGoal.recommended_category_ids.includes(cat.id)) {
      score += 18;
    }

    if (score >= 4) {
      hits.push({
        id: cat.id,
        kind: 'category',
        title_bn: cat.title_bn,
        title_en: cat.title_en,
        subtitle_bn: cat.short_description.bn,
        subtitle_en: cat.short_description.en,
        path_bn: `AI / ${divMeta.title_bn}`,
        path_en: `AI / ${divMeta.title_en}`,
        score,
        category: cat,
      });
    }

    for (const feat of cat.features) {
      const fTitle = normalizeText(`${feat.title_bn} ${feat.title_en}`);
      const fBody = normalizeText(`${feat.short_description.bn} ${feat.short_description.en}`);
      const fTitleWords = fTitle.split(' ').filter(Boolean);
      const fBodyWords = fBody.split(' ').filter(Boolean);

      let fScore = 0;
      if (fTitle.includes(q)) fScore += 24;
      for (const tk of tokens) {
        fScore += tokenFuzzyMatch(tk, fTitleWords) * 2.0;
        fScore += tokenFuzzyMatch(tk, fBodyWords) * 0.6;
      }

      if (fScore >= 6) {
        hits.push({
          id: feat.id,
          kind: 'feature',
          title_bn: feat.title_bn,
          title_en: feat.title_en,
          subtitle_bn: feat.short_description.bn,
          subtitle_en: feat.short_description.en,
          path_bn: `${divMeta.title_bn} / ${cat.title_bn}`,
          path_en: `${divMeta.title_en} / ${cat.title_en}`,
          score: fScore,
          category: cat,
          feature: feat,
        });
      }
    }
  }

  // 2. Score Practical Workflows
  for (const wf of PRACTICAL_WORKFLOWS) {
    const wfCorpus = normalizeText(
      `${wf.title_bn} ${wf.title_en} ${wf.root_prompt.bn} ${wf.root_prompt.en} ${wf.description.bn} ${wf.description.en}`
    );
    const wfWords = wfCorpus.split(' ').filter(Boolean);

    let wfScore = 0;
    if (wfCorpus.includes(q)) wfScore += 26;
    for (const tk of tokens) {
      wfScore += tokenFuzzyMatch(tk, wfWords) * 1.6;
    }
    if (matchedGoal && matchedGoal.recommended_workflow_id === wf.id) {
      wfScore += 25;
    }

    if (wfScore >= 5) {
      hits.push({
        id: wf.id,
        kind: 'workflow',
        title_bn: wf.title_bn,
        title_en: wf.title_en,
        subtitle_bn: wf.description.bn,
        subtitle_en: wf.description.en,
        path_bn: 'AI / প্র্যাকটিক্যাল ওয়ার্কফ্লো',
        path_en: 'AI / Practical Workflows',
        score: wfScore,
        workflow: wf,
      });
    }
  }

  // Ensure matched goal's top recommended categories appear even if query was colloquial
  if (matchedGoal) {
    for (const catId of matchedGoal.recommended_category_ids) {
      if (!hits.some((h) => h.id === catId)) {
        const cat = getCategoryById(catId);
        if (cat) {
          const divMeta = DIVISION_META[cat.division];
          hits.push({
            id: cat.id,
            kind: 'category',
            title_bn: cat.title_bn,
            title_en: cat.title_en,
            subtitle_bn: cat.short_description.bn,
            subtitle_en: cat.short_description.en,
            path_bn: `AI / ${divMeta.title_bn}`,
            path_en: `AI / ${divMeta.title_en}`,
            score: 15,
            category: cat,
          });
        }
      }
    }
  }

  hits.sort((a, b) => b.score - a.score);
  return {
    query: rawQuery,
    matchedGoal,
    hits: hits.slice(0, limit),
  };
}
