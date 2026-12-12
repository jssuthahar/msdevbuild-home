/**
 * JSON-LD for Python pages. Person and Organization are defined once in
 * BaseLayout (#person, #organization); everything here points at those @ids so
 * answer engines attach every lesson to the same MSDEVBUILD / Suthahar entity.
 */
import { SITE } from '../../config';
import { courseUpdated, DISCLAIMER, type PyCourse } from '../../data/python/courses';
import { courseLessons, plain, lessonMinutes, type LessonRef, type McqQuestion } from '../../data/python';
import { ENTITY } from '@msdevbuild/config';

export const abs = (path: string) => new URL(path, SITE.url).href;
const ORG = { '@id': `${SITE.url}/#organization` };
const PERSON = { '@id': ENTITY.personId };

export interface Crumb { name: string; href: string }

export const breadcrumbSchema = (crumbs: Crumb[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.href) })),
});

export const faqSchema = (faq: { q: string; a: string }[]) => ({
  '@type': 'FAQPage',
  mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: plain(f.a) } })),
});

export function courseSchema(c: PyCourse) {
  const url = abs(`/python/${c.slug}/`);
  const lessons = c.status === 'live' ? courseLessons(c) : [];
  return {
    '@type': 'Course',
    '@id': `${url}#course`,
    name: `${c.code}: ${c.name}`,
    courseCode: c.code,
    description: c.blurb,
    url,
    provider: ORG,
    creator: PERSON,
    inLanguage: 'en',
    isAccessibleForFree: true,
    educationalLevel: c.difficulty,
    teaches: c.objectives,
    coursePrerequisites: c.prerequisites,
    educationalCredentialAwarded: `${c.credential} (MSDEVBUILD course credential, not an official vendor certification)`,
    timeRequired: `PT${c.hours}H`,
    dateModified: courseUpdated(c.slug),
    offers: { '@type': 'Offer', category: 'Free', price: 0, priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'Online', courseWorkload: `PT${c.hours}H`, inLanguage: 'en' },
    syllabusSections: c.modules.map((m) => ({ '@type': 'Syllabus', name: m.title, description: (m.lessons ? lessons.filter((l) => l.module.id === m.id).map((l) => l.lesson.title) : m.outline ?? []).join(', ') })),
    ...(lessons.length && { hasPart: lessons.map((l) => ({ '@type': 'LearningResource', name: l.lesson.title, url: abs(l.href) })) }),
    disambiguatingDescription: DISCLAIMER,
  };
}

export function lessonSchema(ref: LessonRef) {
  const { lesson: l, course: c } = ref;
  const url = abs(ref.href);
  return {
    '@type': ['TechArticle', 'LearningResource'],
    '@id': `${url}#lesson`,
    headline: l.seoTitle,
    name: l.title,
    description: l.description,
    abstract: plain(l.answer),
    url,
    author: PERSON,
    publisher: ORG,
    inLanguage: 'en',
    isAccessibleForFree: true,
    dateModified: courseUpdated(c.slug),
    learningResourceType: 'Lesson',
    educationalLevel: c.difficulty,
    timeRequired: `PT${lessonMinutes(l)}M`,
    teaches: l.learn,
    proficiencyLevel: c.difficulty === 'Advanced' ? 'Expert' : 'Beginner',
    programmingLanguage: 'Python',
    isPartOf: { '@id': `${abs(`/python/${c.slug}/`)}#course` },
    speakable: { '@type': 'SpeakableSpecification', cssSelector: ['[data-speakable]'] },
  };
}

export function quizSchema(name: string, about: string, qs: McqQuestion[], level = 'Beginner') {
  return {
    '@type': 'Quiz',
    name,
    about: { '@type': 'Thing', name: about },
    educationalLevel: level,
    hasPart: qs.map((q) => ({
      '@type': 'Question',
      eduQuestionType: 'Multiple choice',
      name: q.q,
      text: q.q,
      acceptedAnswer: { '@type': 'Answer', text: q.options[q.answer], answerExplanation: { '@type': 'Comment', text: q.why } },
      suggestedAnswer: q.options.filter((_, i) => i !== q.answer).map((o) => ({ '@type': 'Answer', text: o })),
    })),
  };
}
