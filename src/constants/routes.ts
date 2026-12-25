// constants/routes.ts
export const ROUTES = {
  home: "/",
  explore: "/explore",
  channelVivart: "/channel-vivart",
  channelVivartBrowse: "/channel-vivart/browse",
  originals: "/originals",
  series: (slug: string) => `/originals/${slug}`,
  video: (programme: string, episode: string) =>
    `/channel-vivart/${programme}/${episode}`,
  initiatives: "/initiatives",
  stories: "/stories",
  about: "/about",
  waitlist: "/waitlist",
  privacy: "/privacy",
  admin: {
    signIn: "/admin/sign-in",
    overview: "/admin",
    content: "/admin/content",
    site: "/admin/site",
    waitlist: "/admin/waitlist",
  },
} as const;
