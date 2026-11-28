import test from 'node:test';
import assert from 'node:assert/strict';
import {
  STUDIO_AI_TOOLS,
  STUDIO_CATEGORIES,
  filterStudioTools,
} from './src/data/studioDirectory';
import { AI_VIDEO_PIPELINE_STEPS, AI_VIDEO_STYLES } from './src/data/videoCourseData';
import { STARTER_SHOWCASES } from './src/data/starterShowcases';
import {
  getPathForDirectoryView,
  parseDirectoryView,
  parseFullRoute,
} from './src/utils/router';
import {
  buildShowcaseShareUrl,
  generateSafeShowcaseSlug,
  parseVideoEmbed,
  validateShowcaseInput,
} from './src/utils/showcaseValidation';
import {
  generateSafePdfSlug,
  validatePdfGuideInput,
} from './src/utils/pdfGuideValidation';
import {
  AI_GLOSSARY_TERMS,
  CAPTION_TEMPLATES,
  FACEBOOK_MESSENGER_URL,
  FACEBOOK_PAGE_URL,
  FACELESS_YT_STEPS,
  FREE_TOOLS_SHOWCASE,
  LEARNING_ROADMAP_LEVELS,
  PDF_GUIDES,
  PDF_SHARE_BASE_URL,
  TOOL_COMPARISON_ROWS,
  VIRAL_HOOK_CATEGORIES,
  WEEKLY_AI_NEWS,
  buildAddPdfPrompt,
  buildPdfDeepLink,
  parsePdfDeepLinkSlug,
} from './src/data/studioExpansionData';
import { AI_NEWS_FEED } from './src/data/aiNewsData';

const VALID_SHOWCASE_BASE = {
  id: 'dhaka-cinema-test',
  title: 'Dhaka Rain Cinema with Google Flow',
  summary: 'Complete 4-step cinematic prompt workflow using Google Flow and Higgsfield AI.',
  category: 'video-generation',
  videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  thumbnailUrl: 'https://images.example.com/thumb.jpg',
  toolsUsed: ['Google Flow', 'Higgsfield AI', 'Claude AI'],
  prompts: [
    {
      stepLabel: 'Step 1 · Video Prompt',
      toolName: 'Google Flow',
      toolUrl: 'https://labs.google/fx/tools/flow',
      promptText: 'Cinematic 35mm slow dolly-in over rainy Dhaka night street.',
      usageGuide: 'Select Omni 1.2 Flash inside Google Flow.',
    },
  ],
  researchNotes: 'Keep film grain at 10% for uniform texture.',
  isPublished: true,
  authorId: 'uid_rayhan_admin',
  authorName: 'Ferdous Rayhan',
};

test('Dirty Dozen security validation accepts valid showcase payload and rejects all malicious payloads', () => {
  // Valid payload passes
  const ok = validateShowcaseInput(VALID_SHOWCASE_BASE);
  assert.equal(ok.valid, true, `Expected valid showcase, got: ${ok.errors.join('; ')}`);

  // 1. Path traversal / illegal characters in slug ID
  assert.equal(validateShowcaseInput({ ...VALID_SHOWCASE_BASE, id: '../admin/hack' }).valid, false);
  assert.equal(validateShowcaseInput({ ...VALID_SHOWCASE_BASE, id: '' }).valid, false);

  // 2. Oversized title (>160) & empty title
  assert.equal(validateShowcaseInput({ ...VALID_SHOWCASE_BASE, title: 'x'.repeat(161) }).valid, false);
  assert.equal(validateShowcaseInput({ ...VALID_SHOWCASE_BASE, title: 'A' }).valid, false);

  // 3. Invalid category enum
  assert.equal(validateShowcaseInput({ ...VALID_SHOWCASE_BASE, category: 'hacked-cat' }).valid, false);

  // 4. Javascript / non-https videoUrl or thumbnailUrl injection
  assert.equal(
    validateShowcaseInput({ ...VALID_SHOWCASE_BASE, videoUrl: 'javascript:alert(1)' }).valid,
    false
  );
  assert.equal(
    validateShowcaseInput({ ...VALID_SHOWCASE_BASE, thumbnailUrl: 'http://insecure.example.com/a.jpg' }).valid,
    false
  );

  // 5. Empty or oversized toolsUsed (>12)
  assert.equal(validateShowcaseInput({ ...VALID_SHOWCASE_BASE, toolsUsed: [] }).valid, false);
  assert.equal(
    validateShowcaseInput({
      ...VALID_SHOWCASE_BASE,
      toolsUsed: Array.from({ length: 13 }, (_, i) => `Tool${i}`),
    }).valid,
    false
  );

  // 6. Empty prompts or javascript toolUrl inside prompt
  assert.equal(validateShowcaseInput({ ...VALID_SHOWCASE_BASE, prompts: [] }).valid, false);
  assert.equal(
    validateShowcaseInput({
      ...VALID_SHOWCASE_BASE,
      prompts: [
        {
          ...VALID_SHOWCASE_BASE.prompts[0],
          toolUrl: 'javascript:void(0)',
        },
      ],
    }).valid,
    false
  );

  // 7. Oversized researchNotes (>4000)
  assert.equal(
    validateShowcaseInput({ ...VALID_SHOWCASE_BASE, researchNotes: 'a'.repeat(4001) }).valid,
    false
  );
});

test('parseVideoEmbed supports YouTube, Shorts, Facebook, Google Drive, Vimeo, MP4, and rejects insecure schemes', () => {
  assert.deepEqual(parseVideoEmbed('https://www.youtube.com/watch?v=abcDEF12345'), {
    kind: 'youtube',
    embedUrl: 'https://www.youtube.com/embed/abcDEF12345',
  });
  assert.deepEqual(parseVideoEmbed('https://youtube.com/shorts/xyz12345678'), {
    kind: 'youtube',
    embedUrl: 'https://www.youtube.com/embed/xyz12345678',
  });
  assert.deepEqual(parseVideoEmbed('https://youtu.be/abcDEF12345'), {
    kind: 'youtube',
    embedUrl: 'https://www.youtube.com/embed/abcDEF12345',
  });
  assert.deepEqual(parseVideoEmbed('https://drive.google.com/file/d/1AbCdEfGhIj/view'), {
    kind: 'drive',
    embedUrl: 'https://drive.google.com/file/d/1AbCdEfGhIj/preview',
  });
  assert.equal(parseVideoEmbed('https://www.facebook.com/watch/?v=123456').kind, 'facebook');
  assert.equal(parseVideoEmbed('https://cdn.example.com/demo.mp4').kind, 'mp4');
  assert.equal(parseVideoEmbed('javascript:alert(1)').kind, 'none');
});

test('direct showcase share URL builder and slug parser round-trip accurately', () => {
  const slug = generateSafeShowcaseSlug('Rainy Dhaka Cinema!');
  assert.match(slug, /^[a-zA-Z0-9_-]+$/);
  const fullUrl = buildShowcaseShareUrl('https://rayhan-ai-studio.onrender.com/', slug);
  assert.equal(fullUrl, `https://rayhan-ai-studio.onrender.com/p/${slug}`);
  const parsed = parseFullRoute(`/p/${slug}`);
  assert.deepEqual(parsed, { page: 'library', showcaseId: slug });

  // Dedicated AI category page routes resolve cleanly
  assert.deepEqual(parseFullRoute('/tools/video'), { page: 'tools', showcaseId: null });
  assert.equal(parseDirectoryView('/tools/video'), 'video');
  assert.equal(parseDirectoryView('/tools/image'), 'image');
  assert.equal(parseDirectoryView('/tools/chat'), 'chat');
  assert.equal(parseDirectoryView('/tools/coding'), 'coding');
  assert.equal(parseDirectoryView('/tools/budget-models'), 'budget-models');
  assert.equal(parseDirectoryView('/tools/free'), 'free');
  assert.equal(parseDirectoryView('/tools/compare'), 'compare');
  assert.equal(parseDirectoryView('/tools'), 'hub');
  assert.equal(getPathForDirectoryView('hub'), '/tools');
  assert.equal(getPathForDirectoryView('image'), '/tools/image');
  assert.equal(getPathForDirectoryView('free'), '/tools/free');
});

test('Rayhan AI Studio directory, courses, blueprints, and master-plan expansion satisfy completeness invariants', () => {
  assert.equal(STUDIO_CATEGORIES.length, 11, 'Must have 11 AI categories including budget-models');
  assert.equal(STUDIO_AI_TOOLS.length, 76, 'Must include exactly 76 curated AI tools (52 original + 24 new)');
  for (const tool of STUDIO_AI_TOOLS) {
    assert.ok(tool.url.startsWith('https://'), `Tool ${tool.id} must have valid https Visit URL`);
    assert.ok(tool.domain.length > 2, `Tool ${tool.id} must have domain for logo badge`);
  }

  // Verify pay-per-use filter and Vosu AI
  const payPerUseTools = filterStudioTools(STUDIO_AI_TOOLS, 'all', '', 'pay-per-use', false);
  assert.ok(payPerUseTools.some((t) => t.id === 'tool-vosu-ai'), 'Vosu AI must match pay-per-use filter');

  // Verify free filter includes Wan 2.2, YouTube Create, Instagram Edits
  const freeTools = filterStudioTools(STUDIO_AI_TOOLS, 'all', '', 'free', false);
  assert.ok(freeTools.some((t) => t.id === 'tool-wan-22'));
  assert.ok(freeTools.some((t) => t.id === 'tool-youtube-create'));
  assert.ok(freeTools.some((t) => t.id === 'tool-instagram-edits'));

  // Preserve original flagship mini-courses
  const withCourses = filterStudioTools(STUDIO_AI_TOOLS, 'all', '', 'all', true);
  assert.ok(withCourses.length >= 10, 'Must provide full mini-courses for 10+ flagship tools');
  assert.ok(withCourses.some((t) => t.id === 'tool-google-flow'));
  assert.ok(withCourses.some((t) => t.id === 'tool-higgsfield'));
  assert.ok(withCourses.some((t) => t.id === 'tool-chatgpt'));
  assert.ok(withCourses.some((t) => t.id === 'tool-claude'));
  assert.ok(withCourses.some((t) => t.id === 'tool-notebooklm'));

  // 2 Courses + 6 Playbooks
  assert.equal(AI_VIDEO_PIPELINE_STEPS.length, 8, 'Video course must cover all 8 creator steps');
  assert.equal(FACELESS_YT_STEPS.length, 6, 'Faceless YouTube course must cover all 6 steps');
  assert.equal(AI_VIDEO_STYLES.length, 6, 'Video course must include 6 viral AI video styles');

  // 10 Prompt Blueprints passing Firestore security schema validation
  assert.equal(STARTER_SHOWCASES.length, 10, 'Must include 10 prompt blueprints (3 original + 7 new)');
  for (const sc of STARTER_SHOWCASES) {
    assert.equal(validateShowcaseInput(sc).valid, true, `Starter showcase ${sc.id} must pass validation`);
  }

  // Free tools (18), Tool comparison (11), Viral hooks (50) + Captions (5)
  assert.equal(FREE_TOOLS_SHOWCASE.length, 18, 'Free AI tools section must list all 18 tools');
  for (const ft of FREE_TOOLS_SHOWCASE) {
    assert.ok(ft.url.startsWith('https://'), `Free tool ${ft.id} must have valid https URL`);
  }
  assert.equal(TOOL_COMPARISON_ROWS.length, 11, 'Tool comparison table must have all 11 rows');
  const totalHooks = VIRAL_HOOK_CATEGORIES.reduce((sum, cat) => sum + cat.hooks.length, 0);
  assert.equal(VIRAL_HOOK_CATEGORIES.length, 5, 'Viral hooks must have 5 categories');
  assert.equal(totalHooks, 50, 'Viral hook library must contain exactly 50 hooks');
  assert.equal(CAPTION_TEMPLATES.length, 5, 'Must provide 5 ready caption templates');

  // 5 PDF Guides + Flow Gemini Omni 1.2 Flash correction + ?pdf= deep link parser
  assert.equal(PDF_GUIDES.length, 5, 'Must include 5 PDF guides');
  const flowGuide = PDF_GUIDES.find((g) => g.slug === 'flow');
  assert.ok(flowGuide, 'Flow PDF guide must exist');
  assert.ok(
    flowGuide.title_bn.includes('Gemini Omni 1.2 Flash') && !flowGuide.title_bn.includes('Veo 3.1'),
    'Flow PDF guide title must reference Gemini Omni 1.2 Flash (not Veo 3.1)'
  );
  for (const g of PDF_GUIDES) {
    assert.ok(g.driveUrl.startsWith('https://drive.google.com/'), `PDF guide ${g.slug} must use Drive URL`);
  }
  assert.equal(parsePdfDeepLinkSlug('?pdf=gemini-motion'), 'gemini-motion');
  assert.equal(parsePdfDeepLinkSlug('?pdf=flow'), 'flow');
  assert.equal(parsePdfDeepLinkSlug('?pdf=unknown'), null);
  assert.equal(parsePdfDeepLinkSlug(''), null);

  // PDF copy-link deep link builder & Add-PDF AI Studio prompt generator
  assert.equal(
    buildPdfDeepLink('gemini-motion', 'http://127.0.0.1:3000'),
    `${PDF_SHARE_BASE_URL}/?pdf=gemini-motion`
  );
  assert.equal(
    buildPdfDeepLink('flow', 'https://ais-pre-yzfp4vkehr2mbpjhiu44y4-775482993138.asia-southeast1.run.app'),
    'https://ais-pre-yzfp4vkehr2mbpjhiu44y4-775482993138.asia-southeast1.run.app/?pdf=flow'
  );
  assert.equal(
    buildAddPdfPrompt({
      title: 'নতুন AI গাইড',
      date: '২৯ নভেম্বর ২০২৬',
      keyword: 'newai',
      driveUrl: 'https://drive.google.com/file/d/abc/view',
    }),
    'PDF লাইব্রেরিতে এই নতুন গাইডটা যোগ করো: [নতুন AI গাইড, ২৯ নভেম্বর ২০২৬, NEWAI, https://drive.google.com/file/d/abc/view]'
  );

  // Top AI News Feed (3 initial items, newest on top, free-claude & flow linked to PDF guides)
  assert.ok(AI_NEWS_FEED.length >= 3, 'Top AI News feed must have at least 3 items');
  assert.equal(AI_NEWS_FEED[0].pdfSlug, undefined);
  assert.equal(AI_NEWS_FEED[1].pdfSlug, 'free-claude');
  assert.equal(AI_NEWS_FEED[2].pdfSlug, 'flow');

  // Weekly AI News (5), Glossary (20), Roadmap (4), FB URLs
  assert.equal(WEEKLY_AI_NEWS.length, 5, 'Weekly AI news must have 5 items');
  assert.equal(AI_GLOSSARY_TERMS.length, 20, 'AI Glossary must have 20 Bangla terms');
  assert.equal(LEARNING_ROADMAP_LEVELS.length, 4, 'Learning roadmap must have 4 levels');
  assert.equal(FACEBOOK_PAGE_URL, 'https://www.facebook.com/61571396045260');
  assert.equal(FACEBOOK_MESSENGER_URL, 'https://m.me/61571396045260');
});

test('PdfGuide Firestore validation accepts valid payloads and blocks malicious inputs', () => {
  const validPdf = {
    slug: 'free-ai-video-guide',
    title_bn: 'ফ্রি AI ভিডিও বানানোর সম্পূর্ণ গাইড',
    summary_bn: 'ধাপে ধাপে ফ্রি টুল দিয়ে সিনেমাটিক ভিডিও তৈরি করার বাংলা গাইড।',
    modelTag: 'Google Flow',
    keyword: 'FREEVIDEO',
    driveUrl: 'https://drive.google.com/file/d/1AbCdEfGhIj/view',
    isPublished: true,
    authorId: 'uid_rayhan_admin',
    authorName: 'Ferdous Rayhan',
  };

  assert.equal(validatePdfGuideInput(validPdf).valid, true);
  assert.equal(validatePdfGuideInput({ ...validPdf, slug: '../hack' }).valid, false);
  assert.equal(validatePdfGuideInput({ ...validPdf, title_bn: 'A' }).valid, false);
  assert.equal(validatePdfGuideInput({ ...validPdf, title_bn: 'x'.repeat(161) }).valid, false);
  assert.equal(validatePdfGuideInput({ ...validPdf, driveUrl: 'javascript:alert(1)' }).valid, false);
  assert.equal(validatePdfGuideInput({ ...validPdf, driveUrl: 'http://insecure.com/a.pdf' }).valid, false);
  assert.equal(validatePdfGuideInput({ ...validPdf, keyword: '' }).valid, false);

  const generated = generateSafePdfSlug('Google Flow Guide!');
  assert.match(generated, /^[a-zA-Z0-9_-]+$/);
});
