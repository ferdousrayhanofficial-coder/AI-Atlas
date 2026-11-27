import test from 'node:test';
import assert from 'node:assert/strict';
import {
  AI_CAPABILITIES,
  AI_CONTENT_CREATION,
  AI_INDUSTRIES,
  AI_MODELS_CATALOG,
  AI_MODEL_CATEGORIES,
  AI_SPECIALIZED_FIELDS,
  AI_SYSTEMS_APPROACHES,
  ALL_ATLAS_CATEGORIES,
  PRACTICAL_WORKFLOWS,
  STUDENT_GOAL_PRESETS,
  filterAiModels,
  getCategoryById,
  getModelById,
  toggleCompareModelIds,
} from '../data';
import { APP_PAGES, getPageMeta, getPathForPage, parseRoute } from './router';
import { levenshteinDistance, matchGoalIntent, searchAtlas } from './searchEngine';
import { pushRecentList, toggleBookmarkList } from './storage';

test('taxonomy satisfies complete educational counts', () => {
  assert.equal(AI_CAPABILITIES.length, 25, 'Should contain all 25 AI Capabilities');
  assert.equal(AI_INDUSTRIES.length, 22, 'Should contain all 22 Industry Applications');
  assert.equal(AI_SPECIALIZED_FIELDS.length, 15, 'Should contain all 15 Specialized Fields');
  assert.equal(AI_CONTENT_CREATION.length, 21, 'Should contain all 21 Content Creation tracks');
  assert.equal(AI_SYSTEMS_APPROACHES.length, 10, 'Should contain 10 AI Systems & Approaches');

  const textCap = getCategoryById('cap-text-language');
  assert.ok(textCap, 'AI Text & Language must exist');
  assert.equal(textCap.subcategories.length, 22, 'AI Text & Language should have all 22 requested subfeatures');

  const ytWorkflow = PRACTICAL_WORKFLOWS.find((w) => w.id === 'wf-youtube-video');
  assert.ok(ytWorkflow, 'YouTube video workflow must exist');
  assert.equal(ytWorkflow.steps.length, 18, 'YouTube workflow should have all 18 steps');
});

test('all cross-references across categories and workflows resolve cleanly', () => {
  for (const cat of ALL_ATLAS_CATEGORIES) {
    for (const relId of cat.related_topics) {
      assert.ok(getCategoryById(relId), `Broken related_topics ref "${relId}" in ${cat.id}`);
    }
    for (const id of cat.linked_capabilities || []) {
      assert.ok(getCategoryById(id), `Broken linked_capabilities ref "${id}" in ${cat.id}`);
    }
    for (const id of cat.linked_industries || []) {
      assert.ok(getCategoryById(id), `Broken linked_industries ref "${id}" in ${cat.id}`);
    }
    for (const id of cat.linked_specialized || []) {
      assert.ok(getCategoryById(id), `Broken linked_specialized ref "${id}" in ${cat.id}`);
    }
  }

  for (const wf of PRACTICAL_WORKFLOWS) {
    for (const step of wf.steps) {
      for (const catId of step.ai_category_ids) {
        assert.ok(getCategoryById(catId), `Broken workflow step ref "${catId}" in ${wf.id}/${step.id}`);
      }
    }
  }
});

test('goal-based intent search resolves Bangla goals to workflows and capabilities', () => {
  const videoRes = searchAtlas('আমি একটি ভিডিও তৈরি করতে চাই');
  assert.equal(videoRes.matchedGoal?.id, 'goal-youtube-video');
  assert.ok(videoRes.hits.some((h) => h.id === 'wf-youtube-video'));
  assert.ok(videoRes.hits.some((h) => h.id === 'cap-video-generation'));

  const adRes = searchAtlas('আমি একটি বিজ্ঞাপন তৈরি করতে চাই');
  assert.equal(adRes.matchedGoal?.id, 'goal-advertisement');
  assert.ok(adRes.hits.some((h) => h.id === 'wf-ad-campaign'));

  const webRes = searchAtlas('আমি একটি ওয়েবসাইট বানাতে চাই');
  assert.equal(webRes.matchedGoal?.id, 'goal-website');
  assert.ok(webRes.hits.some((h) => h.id === 'cap-coding'));
});

test('bilingual and fuzzy typo-tolerant search returns relevant results including AI models', () => {
  assert.equal(levenshteinDistance('video', 'vdeo'), 1);

  const fuzzyVideo = searchAtlas('vdeo');
  assert.ok(fuzzyVideo.hits.some((h) => h.id === 'cap-video-generation' || h.id === 'cap-video-editing'));

  const banglaBio = searchAtlas('বায়োটেকনোলজি');
  assert.ok(banglaBio.hits.some((h) => h.id === 'spec-biotech'));

  const goalCheck = matchGoalIntent('I want to create an online course');
  assert.equal(goalCheck?.id, 'goal-online-course');

  const gptHits = searchAtlas('ChatGPT');
  assert.ok(gptHits.hits.some((h) => h.kind === 'model' && h.id === 'model-chatgpt'));

  const midjourneyHits = searchAtlas('Midjourney');
  assert.ok(midjourneyHits.hits.some((h) => h.kind === 'model' && h.id === 'model-midjourney'));
});

test('bookmark toggle and recently viewed list maintain deduplication and order', () => {
  const itemA = {
    id: 'cap-text-language',
    kind: 'category' as const,
    title_bn: 'AI টেক্সট ও ভাষা',
    title_en: 'AI Text & Language',
    division: 'capabilities',
  };
  const itemB = {
    id: 'ind-healthcare',
    kind: 'category' as const,
    title_bn: 'স্বাস্থ্যসেবা ও চিকিৎসা',
    title_en: 'Healthcare & Medicine',
    division: 'industries',
  };

  let bookmarks = toggleBookmarkList([], itemA);
  assert.equal(bookmarks.length, 1);
  bookmarks = toggleBookmarkList(bookmarks, itemB);
  assert.equal(bookmarks.length, 2);
  bookmarks = toggleBookmarkList(bookmarks, itemA);
  assert.equal(bookmarks.length, 1);
  assert.equal(bookmarks[0].id, itemB.id);

  let recent = pushRecentList([], itemA, 2);
  recent = pushRecentList(recent, itemB, 2);
  recent = pushRecentList(recent, itemA, 2);
  assert.equal(recent.length, 2);
  assert.equal(recent[0].id, itemA.id);
  assert.equal(recent[1].id, itemB.id);
});

test('multi-page router resolves all 5 studio pages, /p/:slug direct links, and legacy aliases safely', () => {
  assert.equal(APP_PAGES.length, 5);
  for (const page of APP_PAGES) {
    assert.equal(parseRoute(page.path), page.id);
    assert.equal(parseRoute(`${page.path}/`), page.id);
    assert.equal(getPathForPage(page.id), page.path);
    assert.equal(getPageMeta(page.id).id, page.id);
  }
  assert.equal(parseRoute('/p/dhaka-monsoon-cinema-flow'), 'library');
  assert.equal(getPathForPage('library', 'dhaka-monsoon-cinema-flow'), '/p/dhaka-monsoon-cinema-flow');
  assert.equal(parseRoute('/models'), 'tools');
  assert.equal(parseRoute('/create'), 'video-studio');
  assert.equal(parseRoute('/unknown-route'), 'home');
  assert.equal(parseRoute(''), 'home');
});

test('AI models catalog, presets, filters, and side-by-side compare helper work accurately', () => {
  assert.ok(AI_MODELS_CATALOG.length >= 20, 'Catalog should include at least 20 curated AI models');
  assert.equal(AI_MODEL_CATEGORIES.length, 7, 'Should include all 7 model categories');

  for (const preset of STUDENT_GOAL_PRESETS) {
    assert.ok(preset.recommendedModelIds.length >= 2, `Preset ${preset.id} should recommend multiple models`);
    for (const modelId of preset.recommendedModelIds) {
      assert.ok(getModelById(modelId), `Broken model ref "${modelId}" in preset ${preset.id}`);
    }
  }

  const chatModels = filterAiModels(AI_MODELS_CATALOG, 'chat', '');
  assert.ok(chatModels.some((m) => m.id === 'model-chatgpt'));
  assert.ok(chatModels.some((m) => m.id === 'model-gemini'));
  assert.ok(chatModels.some((m) => m.id === 'model-claude'));

  const imageSearch = filterAiModels(AI_MODELS_CATALOG, 'image', 'Midjourney');
  assert.equal(imageSearch.length, 1);
  assert.equal(imageSearch[0].id, 'model-midjourney');

  const freeOnly = filterAiModels(AI_MODELS_CATALOG, 'all', '', 'free');
  assert.ok(freeOnly.length > 0 && freeOnly.every((m) => m.pricingTier === 'free'));

  let compared: string[] = [];
  compared = toggleCompareModelIds(compared, 'model-chatgpt', 3);
  compared = toggleCompareModelIds(compared, 'model-gemini', 3);
  compared = toggleCompareModelIds(compared, 'model-claude', 3);
  assert.deepEqual(compared, ['model-chatgpt', 'model-gemini', 'model-claude']);
  // Adding 4th rotates out oldest
  compared = toggleCompareModelIds(compared, 'model-deepseek', 3);
  assert.deepEqual(compared, ['model-gemini', 'model-claude', 'model-deepseek']);
  // Toggling existing removes it
  compared = toggleCompareModelIds(compared, 'model-claude', 3);
  assert.deepEqual(compared, ['model-gemini', 'model-deepseek']);
});
