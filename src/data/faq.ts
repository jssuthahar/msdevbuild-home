/**
 * Questions people actually ask about MSDEVBUILD. One list, three uses:
 *   - the FAQ on the home page (visible text, so answer engines can quote it),
 *   - its FAQPage JSON-LD,
 *   - Ask Nimbus, which answers these first (`keys` are what people type).
 * Answers open with the direct answer in one sentence (AEO), then the detail.
 */
export interface Faq {
  id: string;
  q: string;
  a: string;
  /** Words that point at this answer in the chatbot (lower case). */
  keys: string[];
  /** Optional next step shown under the answer. */
  link?: { label: string; href: string };
}

export const FAQ: Faq[] = [
  {
    id: 'what',
    q: 'What is MSDEVBUILD?',
    a: 'MSDEVBUILD (Multi-Stack Dev Build) is a free learning platform by Suthahar Jegatheesan for cloud, AI, mobile and system design. It has three parts: this home site with System Design and your profile, Azure for certification practice, and the blog for real engineering stories.',
    keys: ['what is', 'msdevbuild', 'about', 'who', 'platform'],
  },
  {
    id: 'python',
    q: 'Can I learn Python on MSDEVBUILD?',
    a: 'Yes. MSDEVBUILD teaches Python free from zero to job-ready: every lesson runs real Python in your browser and animates what the code does, then you solve a challenge and take a quiz. Roadmaps cover AI, development, data, automation and cloud, and there is a path for children aged 8 to 14.',
    keys: ['python', 'learn python', 'coding', 'programming', 'kids', 'children'],
    link: { label: 'Open Python', href: '/python/' },
  },
  {
    id: 'free',
    q: 'Is MSDEVBUILD free?',
    a: 'Yes. Every lesson, System Design topic, practice question and article is free, and an account is optional. Signing in only adds things like synced progress and a public profile.',
    keys: ['free', 'cost', 'price', 'pay', 'paid', 'money'],
  },
  {
    id: 'account',
    q: 'Do I need an account, and does one account work everywhere?',
    a: 'No account is needed to learn. If you sign in with Google, the same account works on msdevbuild.com, the blog and Azure: sign in on one and you are signed in on all of them.',
    keys: ['account', 'sign in', 'signin', 'login', 'log in', 'register', 'sign up', 'signup', 'google'],
    link: { label: 'Open my profile', href: '/profile/' },
  },
  {
    id: 'public-profile',
    q: 'How do I get my own public profile?',
    a: 'Sign in, open My profile, pick a username and choose what to show, then press Publish. Your page goes live at msdevbuild.com/u/your-username. Nothing is public until you publish, and you can take it down at any time.',
    keys: ['public profile', 'username', 'my page', 'share profile', 'portfolio', 'profile link', '/u/'],
    link: { label: 'Set up my public profile', href: '/profile/#public' },
  },
  {
    id: 'edit-profile',
    q: 'How do I edit my profile?',
    a: 'Open My profile while signed in. Change your name, headline, bio, country and links, then press Save. The same profile is used on every MSDEVBUILD site.',
    keys: ['edit profile', 'change name', 'update profile', 'bio', 'headline', 'edit my'],
    link: { label: 'Edit my profile', href: '/profile/' },
  },
  {
    id: 'privacy',
    q: 'Who can see my profile?',
    a: 'Only you can see your private profile. Your public profile shows only the fields you choose, and only after you publish it. MSDEVBUILD never posts anything for you.',
    keys: ['privacy', 'private', 'who can see', 'data', 'delete account', 'delete my'],
    link: { label: 'Privacy policy', href: '/privacy/' },
  },
  {
    id: 'system-design',
    q: 'What does the System Design section cover?',
    a: 'System Design covers nine topic groups: fundamentals, building blocks, architecture patterns, reliability, security, case studies, AI system design, mobile design and Azure mapping. Each topic follows the same path: requirements, estimates, a diagram, trade-offs and how to build it on Azure.',
    keys: ['system design', 'architecture', 'design', 'interview', 'scalability', 'caching', 'microservices'],
    link: { label: 'Explore System Design', href: '/system-design/' },
  },
  {
    id: 'courses',
    q: 'Which courses does MSDEVBUILD offer?',
    a: 'Free courses for Microsoft Azure, AI and GitHub exams such as AZ-900, AZ-104, AI-103 and GH-300, plus Python, System Design, AI and Security courses with their own certificates. There are also Azure simulations, guided projects and multi-part blog series. Browse them all on the Courses page.',
    keys: ['course', 'courses', 'catalog', 'what can i learn', 'learn', 'certifications', 'list'],
    link: { label: 'Browse all courses', href: '/courses/' },
  },
  {
    id: 'simulation',
    q: 'Can I practise Azure without an Azure account?',
    a: 'Yes. The free practice Azure portal has its own Cloud Shell and labs, and the Azure Simulator shows what happens when things fail. Both run in your browser, so you can break things on purpose with no subscription and no bill.',
    keys: ['simulation', 'simulator', 'without account', 'no account', 'sandbox', 'lab', 'labs', 'hands-on', '3d', 'portal', 'cloud shell'],
    link: { label: 'Open the practice portal', href: 'https://azure.msdevbuild.com/portal/' },
  },
  {
    id: 'azure-free',
    q: 'How can I practice Azure for free without a credit card?',
    a: 'Use the MSDEVBUILD practice Azure portal. It is a simulator that runs in your browser, with a Cloud Shell and hands-on labs, and it needs no card and no account. Microsoft’s own free account gives $200 credit for 30 days but asks for a credit or debit card, and the Microsoft Learn sandboxes are no longer available.',
    keys: ['credit card', 'free account', 'azure free', 'without card', 'learn sandbox', 'playground', 'practice azure'],
    link: { label: 'Practice Azure free', href: 'https://azure.msdevbuild.com/portal/' },
  },
  {
    id: 'azure',
    q: 'Can I practise Azure certification exams here?',
    a: 'Yes. Azure at azure.msdevbuild.com has lessons and practice exams for Azure certifications, starting with AZ-900, and your progress syncs when you are signed in.',
    keys: ['azure', 'az-900', 'az900', 'az-104', 'certification', 'exam', 'practice', 'microsoft'],
    link: { label: 'Open Azure', href: 'https://azure.msdevbuild.com/' },
  },
  {
    id: 'blog',
    q: 'Where are the articles?',
    a: 'All articles are on blog.msdevbuild.com: .NET, MAUI, Flutter, Azure, AI and career guides, written from real projects. Ask me a topic and I will find matching articles.',
    keys: ['blog', 'article', 'articles', 'read', 'post', 'posts', 'tutorial'],
    link: { label: 'Read the blog', href: 'https://blog.msdevbuild.com/' },
  },
  {
    id: 'who',
    q: 'Who is behind MSDEVBUILD?',
    a: 'Suthahar Jegatheesan, a Cloud, AI and Mobile Solutions Architect based in Malaysia, builds and writes MSDEVBUILD.',
    keys: ['suthahar', 'author', 'founder', 'who made', 'who runs', 'creator'],
    link: { label: 'About Suthahar', href: 'https://suthahar.msdevbuild.com' },
  },
  {
    id: 'contact',
    q: 'How do I contact MSDEVBUILD?',
    a: 'Use the contact form on the blog, or reach Suthahar on LinkedIn. For account deletion, say so in the message.',
    keys: ['contact', 'email', 'reach', 'message', 'support', 'help me', 'bug', 'problem'],
    link: { label: 'Contact', href: 'https://blog.msdevbuild.com/contact/' },
  },
];
