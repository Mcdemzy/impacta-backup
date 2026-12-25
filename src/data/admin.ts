export interface AdminStat {
  label: string
  value: string
  hint: string
  hintColor: 'success' | 'accent' | 'muted'
}

export const adminStats: AdminStat[] = [
  { label: 'Videos published', value: '128', hint: '+6 this week', hintColor: 'success' },
  { label: 'Stories · chapters', value: '46 · 212', hint: '3 chapters in draft', hintColor: 'accent' },
  { label: 'Active initiatives', value: '6', hint: 'Queenmaker applications open', hintColor: 'success' },
  { label: 'Waitlist sign-ups', value: '4,812', hint: '+18% vs last week', hintColor: 'success' },
]

export type AdminContentType = 'Video' | 'Production' | 'Chapter' | 'Initiative' | 'Story'
export type AdminContentStatus = 'Published' | 'Draft' | 'Unpublished' | 'Processing' | 'Archived'

export interface AdminContentItem {
  id: string
  title: string
  type: AdminContentType
  destination: string // "Channel Vivart" / "Vivart Originals" / "Stories"
  status: AdminContentStatus
  views: string
  updated: string
  gradient: string // CSS gradient for the thumbnail
}

export const adminContent: AdminContentItem[] = [
  {
    id: 'c1',
    title: 'Lagos After Dark · Ep 2',
    type: 'Video',
    destination: 'Channel Vivart',
    status: 'Published',
    views: '12,408',
    updated: '2 Dec 2026',
    gradient: 'linear-gradient(135deg, #D9662C 0%, #8B3A0F 100%)',
  },
  {
    id: 'c2',
    title: 'Crown of Ibadan · Season 1',
    type: 'Production',
    destination: 'Vivart Originals',
    status: 'Published',
    views: '48,190',
    updated: '28 Nov 2026',
    gradient: 'linear-gradient(135deg, #4A90A4 0%, #2A5568 100%)',
  },
  {
    id: 'c3',
    title: 'The Firelight Tales · Ch 5',
    type: 'Chapter',
    destination: 'Stories',
    status: 'Draft',
    views: '—',
    updated: 'Today, 09:14',
    gradient: 'linear-gradient(135deg, #8B2942 0%, #4A1522 100%)',
  },
  {
    id: 'c4',
    title: 'Queenmaker · Cohort 2',
    type: 'Initiative',
    destination: 'Initiatives',
    status: 'Published',
    views: '3,902',
    updated: '14 Oct 2026',
    gradient: 'linear-gradient(135deg, #8B7355 0%, #4A3E2F 100%)',
  },
  {
    id: 'c5',
    title: 'Festival of Masks · Ep 1',
    type: 'Video',
    destination: 'Channel Vivart',
    status: 'Unpublished',
    views: '8,210',
    updated: '20 Nov 2026',
    gradient: 'linear-gradient(135deg, #2F7D5A 0%, #1A3A2A 100%)',
  },
  {
    id: 'c6',
    title: 'The Paper Kite · Ep 1',
    type: 'Video',
    destination: 'Vivart Originals',
    status: 'Processing',
    views: '—',
    updated: 'Today, 10:02',
    gradient: 'linear-gradient(135deg, #6B3A8B 0%, #2E1A3D 100%)',
  },
  {
    id: 'c7',
    title: 'Sound of the City · Pilot',
    type: 'Video',
    destination: 'Channel Vivart',
    status: 'Archived',
    views: '1,044',
    updated: '3 Mar 2026',
    gradient: 'linear-gradient(135deg, #8B6B3A 0%, #3D2E1A 100%)',
  },
  {
    id: 'c8',
    title: "The River's Promise",
    type: 'Story',
    destination: 'Stories',
    status: 'Published',
    views: '6,377',
    updated: '9 Nov 2026',
    gradient: 'linear-gradient(135deg, #4A4A5A 0%, #2A2A3A 100%)',
  },
]

export const needsAttention = [
  {
    id: 'n1',
    kind: 'chapter' as const,
    title: '3 story chapters in draft',
    detail: 'The Firelight Tales',
    action: 'Review',
    href: '/admin/content',
  },
  {
    id: 'n2',
    kind: 'upload' as const,
    title: 'the-paper-kite-ep1.mp4',
    detail: '64% uploaded',
    progress: 64,
  },
  {
    id: 'n3',
    kind: 'flag' as const,
    title: '2 waitlist entries flagged',
    detail: 'Possible duplicate, invalid email',
    action: 'Review',
    href: '/admin/waitlist',
  },
]

export const homepageSlots = [
  { id: 'h1', slot: 'Hero', title: 'Lagos After Dark', gradient: 'linear-gradient(135deg, #D9662C 0%, #8B3A0F 100%)' },
  { id: 'h2', slot: 'Originals', title: 'Crown of Ibadan', gradient: 'linear-gradient(135deg, #4A90A4 0%, #2A5568 100%)' },
  { id: 'h3', slot: 'Initiative', title: 'Queenmaker · Cohort 2', gradient: 'linear-gradient(135deg, #8B2942 0%, #4A1522 100%)' },
  { id: 'h4', slot: 'Story', title: 'The Firelight Tales', gradient: 'linear-gradient(135deg, #8B7355 0%, #4A3E2F 100%)' },
]

export interface WaitlistRow {
  id: string
  name: string
  initials: string
  email: string
  emailInvalid?: boolean
  interests: string
  joined: string
  flag?: 'duplicate' | 'invalid-email'
}

export const waitlistRows: WaitlistRow[] = [
  { id: 'w1', name: 'Adaeze Okafor', initials: 'AO', email: 'adaeze@studio.ng', interests: 'Originals, Stories', joined: 'Today' },
  { id: 'w2', name: 'Tunde Bello', initials: 'TB', email: 'tunde.b@gmail.com', interests: 'Initiatives', joined: 'Today' },
  { id: 'w3', name: 'Ngozi Obi', initials: 'NO', email: 'ngozi@obi.co', interests: 'Channel Vivart', joined: 'Yesterday', flag: 'duplicate' },
  { id: 'w4', name: 'Kelechi Udo', initials: 'KU', email: 'kelechi@@mail', interests: '—', joined: 'Yesterday', flag: 'invalid-email', emailInvalid: true },
  { id: 'w5', name: 'Ifeoma Nwosu', initials: 'IN', email: 'ifeoma.n@yahoo.com', interests: 'Stories', joined: '16 Dec' },
  { id: 'w6', name: 'Samuel Adeyemi', initials: 'SA', email: 'sam.adeyemi@uni.edu.ng', interests: 'Initiatives, Originals', joined: '16 Dec' },
  { id: 'w7', name: 'Halima Bako', initials: 'HB', email: 'halima@bako.studio', interests: 'Channel Vivart', joined: '15 Dec' },
  { id: 'w8', name: 'Chidi Eze', initials: 'CE', email: 'chidi.eze@gmail.com', interests: 'Everything', joined: '15 Dec' },
]

export const waitlistStats = {
  total: '4,812',
  thisWeek: '312',
  flagged: 2,
}

export const pageTextSections = [
  { id: 'home', label: 'Home' },
  { id: 'explore', label: 'Explore Impacta' },
  { id: 'about', label: 'About Us' },
  { id: 'channel-vivart', label: 'Channel Vivart' },
  { id: 'originals', label: 'Vivart Originals' },
  { id: 'stories', label: 'Stories' },
  { id: 'initiatives', label: 'Initiatives' },
  { id: 'waitlist', label: 'Join the Waitlist' },
  { id: 'contact', label: 'Contact & Partnerships' },
] as const

export const pageTextFields: Record<string, { label: string; value: string; multiline?: boolean }[]> = {
  home: [
    { label: 'Hero headline', value: 'Imagination leads. Possibilities unfold.' },
    { label: 'Hero introduction', value: 'A world of ideas, stories, creativity, culture and innovation. Discover extraordinary experiences, every day.', multiline: true },
    { label: 'Pillars heading', value: 'Five pillars. Infinite possibilities.' },
    { label: 'Waitlist invitation', value: 'Be first through the door when Impacta opens.' },
  ],
  explore: [
    { label: 'Hero headline', value: 'A world of possibilities. One connected ecosystem.' },
    { label: 'Intro', value: 'Impacta is an ideas-to-impact ecosystem built around imagination.', multiline: true },
  ],
  about: [
    { label: 'Headline', value: 'Let’s create something meaningful.' },
    { label: 'Intro', value: 'We welcome conversations with individuals, organisations, institutions, creators and potential partners.', multiline: true },
  ],
  'channel-vivart': [
    { label: 'Hero headline', value: 'Channel Vivart. Stories in motion.' },
    { label: 'Intro', value: 'Programmes, entertainment, documentaries, educational productions and cultural showcases.', multiline: true },
  ],
  originals: [
    { label: 'Hero headline', value: 'Vivart Originals. Made to be different.' },
    { label: 'Intro', value: 'Every production should have a reason to exist and a story worth telling.', multiline: true },
  ],
  stories: [
    { label: 'Hero headline', value: 'Open a story. Enter another world.' },
    { label: 'Intro', value: 'Stories entertain, challenge, preserve memories, expand perspectives and help us understand one another.', multiline: true },
  ],
  initiatives: [
    { label: 'Hero headline', value: 'Possibilities in action.' },
    { label: 'Intro', value: 'Some ideas deserve more than admiration. They deserve action.', multiline: true },
  ],
  waitlist: [
    { label: 'Hero headline', value: "Don't just watch what's next. Be part of it." },
    { label: 'Intro', value: 'Impacta is an evolving ecosystem of creativity, stories, productions, initiatives and opportunities.', multiline: true },
  ],
  contact: [
    { label: 'Headline', value: 'Send an enquiry' },
    { label: 'Reply note', value: 'We reply within 3 working days.' },
  ],
}