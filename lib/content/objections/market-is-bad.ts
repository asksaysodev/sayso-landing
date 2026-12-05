import type { ObjectionEntry } from './types';

export const marketIsBad: ObjectionEntry = {
  slug: 'market-is-bad',
  updatedAt: '2026-12-05',
  keyword: 'how to handle market objection real estate',
  seoTitle: 'How to Handle Market Objections in Real Estate',
  seoDescription:
    'When a prospect says the market is bad, ask what specifically concerns them: prices, rates, or the general uncertainty. Three scripts that turn a headline into a conversation about their area.',
  h1: 'How to Handle "The Market Is Bad" in Real Estate',
  objectionQuote: 'The market is bad right now.',
  openingParagraph:
    'When a prospect says "the market is bad," ask what specifically concerns them: prices, rates, or the general uncertainty. The objection is almost never based on data for their area. It is a fear-based response from a prospect who is unsure whether now is the right time to act, and a specific concern is something you can answer.',
  whyTheyTitle: 'Why Prospects Say "The Market Is Bad"',
  whyTheySayThis:
    'When a prospect says the market is bad, they are usually expressing fear, not sharing an analysis. Most people form their opinion from headlines, conversations with friends, or a general feeling that things are uncertain. They have rarely looked at actual data for their specific area or price range.\n\nUnderneath the surface, the real concern is usually about risk. They are afraid of buying at the wrong time, selling for less than they could, or making a move they will regret. Your job is not to argue about conditions. It is to help the prospect see what is actually happening in their situation so they can make an informed decision.',
  responses: {
    safe: {
      label: 'The Safe Response',
      script:
        '"I hear you, and a lot of people feel the same way right now. Can I ask, when you say the market is bad, what specifically has you concerned? Is it prices, rates, or just the overall uncertainty?"',
      whyItWorks:
        'This validates their concern without agreeing or disagreeing. By asking them to define "bad," you often discover the real issue is much more specific than they let on, and a specific concern is something you can actually address.',
    },
    stronger: {
      label: 'The Stronger Response',
      script:
        '"That\'s fair. What would the market need to look like for you to feel comfortable making a move? I\'m asking because a lot of times, people wait for something specific but haven\'t defined what that is yet."',
      whyItWorks:
        'This forces specificity. Most prospects have never defined what a "good" market looks like to them, and once they try, they often realize they are closer to acting than they thought.',
    },
    advanced: {
      label: 'The Advanced Response',
      script:
        '"I get it. And honestly, what most people think the market looks like and what it actually looks like in their area are usually two different things. What if I pulled a quick snapshot of what\'s happening in your price range and we took 15 minutes to go over it? That way you\'re making a decision based on real numbers."',
      whyItWorks:
        'This reframes the objection as a reason to meet. You position yourself as the person who brings real data instead of opinions, and the low time commitment makes it easy for the prospect to say yes.',
    },
  },
  whatToSayNext:
    'After the initial response, shift into discovery questions about their motivation and timeline. Ask what prompted them to start thinking about buying or selling, and what their ideal next step looks like if conditions were right. Agents who handle market objections in real estate effectively use that conversation to uncover the real motivation underneath the fear. Once you understand the motivation, the market becomes context rather than a barrier.',
  commonMistakes: [
    'Arguing that the market is actually good, which makes the prospect feel dismissed',
    'Quoting statistics before asking what specifically concerns them',
    'Agreeing that conditions are bad and suggesting they wait, which kills the conversation',
    'Failing to ask what "a better market" would look like, so you never discover what would move them to act',
    'Dropping the lead entirely because they seem stuck on market conditions',
  ],
  howSaysoHelps:
    'When a prospect says the market is bad, Sayso\'s Pulse feature puts real numbers for their specific area on your screen, so you can answer a headline with data about their street instead of generalities. Real-Time Guidance frames the response for you, so the conversation moves from debating the market to what it means for this prospect\'s decision.',
  relatedObjections: [
    { title: '"The Price Is Too High"', slug: 'price-too-high', keyword: 'how to handle price objection real estate' },
    { title: '"We\'ll Wait for Spring"', slug: 'well-wait-for-spring', keyword: 'how to handle timing objection real estate' },
    { title: '"Not Ready Yet"', slug: 'not-ready-yet', keyword: 'how to handle "not ready yet" real estate' },
    { title: '"I Need to Think About It"', slug: 'need-to-think-about-it', keyword: 'what to say when prospect shuts down' },
  ],
  faq: [
    {
      question: 'What does "the market is bad" really mean in real estate?',
      answer:
        'It usually means the prospect is afraid of making a move at the wrong time, not that they have analyzed market data. Most people are reacting to headlines or general uncertainty rather than conditions in their specific area or price range.',
    },
    {
      question: 'How do you respond when a prospect says the market is bad?',
      answer:
        'Ask what specifically concerns them instead of arguing that conditions are fine. When you help a prospect define what "bad" means to them, the conversation shifts from a vague fear to something concrete you can address with real data.',
    },
    {
      question: 'Should you try to convince a prospect the market is actually good?',
      answer:
        'Telling a prospect they are wrong about the market pushes them further away. Instead, offer to share actual data for their area so they can make their own informed decision. Position yourself as a resource, not an argument.',
    },
    {
      question: 'How can AI help agents handle market objections on calls?',
      answer:
        'Tools like Sayso surface real-time market data and guidance prompts on your screen while you are on the call. Instead of scrambling for numbers or freezing up, you can respond to market concerns with specific, local data and the right response framework.',
    },
  ],
  relatedBlogPost: {
    title: 'The "The Market Is Too Uncertain" Objection: A Script for Hesitant Sellers',
    href: '/blog/market-uncertain-objection/',
  },
  relatedFeature: {
    title: 'Real-Time Market Data',
    href: '/products/pulse',
  },
};
