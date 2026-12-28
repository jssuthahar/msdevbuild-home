/** Every course on this site with a certification exam: for the server that marks them (exams.json) and for their digital badges (/badges/). */
import { PY_COURSES } from '../data/python';
import { EXAMS } from '../data/python/exam';
import { SD_TRACKS } from '../data/system-design/mobile/tracks';

const text = (name: string, area: string) => ({ about: `Completed ${name}, a free online ${area} course from MSDEVBUILD, and passed its final exam.`, criteria: 'Pass the final exam with 70% or more. The MSDEVBUILD server chooses the questions, keeps the time and marks the answers. The exam is taken online without supervision.' });
export const EXAM_LIST = [
  ...PY_COURSES.filter((c) => c.status === 'live' && EXAMS[c.slug]).map((c) => ({ slug: c.slug, code: c.code, name: c.name, paper: `/python/exam/${c.slug}/paper.json`, ...text(c.name, 'Python') })),
  ...SD_TRACKS.map((t) => ({ slug: t.slug, code: t.code, name: t.name, paper: `${t.base}exam/paper.json`, ...text(t.name, t.track) })),
];
