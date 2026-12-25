import { lazy, Suspense } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { PublicLayout } from './layouts/PublicLayout'
import { AdminLayout } from './layouts/AdminLayout'
import { RouteLoading } from './components/common/RouteLoading'
import { ToastProvider } from './components/feedback/ToastProvider'

const Home = lazy(() => import('./pages/home'))
const Explore = lazy(() => import('./pages/explore'))
const ChannelVivartLanding = lazy(() => import('./pages/channel-vivart'))
const ChannelVivartBrowsePage = lazy(() => import('./pages/channel-vivart/browse'))
const ChannelVivartVideo = lazy(() => import('./pages/channel-vivart/[programme]/[ep]'))
const OriginalsLanding = lazy(() => import('./pages/originals'))
const OriginalsLibrary = lazy(() => import('./pages/originals/library'))
const OriginalsSeriesDetail = lazy(() => import('./pages/originals/[series]'))
// const Video = lazy(() => import('./pages/video'))
const StoriesLibrary = lazy(() => import('./pages/stories'))
const StoryReader = lazy(() => import('./pages/stories/reader'))
const Initiatives = lazy(() => import('./pages/initiatives'))
const InitiativeDetail = lazy(() => import('./pages/initiatives/[slug]'))
const Waitlist = lazy(() => import('./pages/waitlist'))
const About = lazy(() => import('./pages/about'))
const NotFound = lazy(() => import('./pages/not-found'))

const AdminSignIn = lazy(() => import('./pages/admin/AdminSignIn'))
const AdminOverview = lazy(() => import('./pages/admin/AdminOverview'))
const AdminContent = lazy(() => import('./pages/admin/AdminContent'))
const AdminSite = lazy(() => import('./pages/admin/AdminSite'))
const AdminWaitlist = lazy(() => import('./pages/admin/AdminWaitlist'))

function withSuspense(node: React.ReactNode) {
  return <Suspense fallback={<RouteLoading />}>{node}</Suspense>
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <PublicLayout />,
    children: [
      { index: true, element: withSuspense(<Home />) },
      { path: 'explore', element: withSuspense(<Explore />) },
      { path: 'originals', element: withSuspense(<OriginalsLanding />) },
      { path: 'originals/library', element: withSuspense(<OriginalsLibrary />) },
      { path: 'originals/:series', element: withSuspense(<OriginalsSeriesDetail />) },
      { path: 'channel-vivart', element: withSuspense(<ChannelVivartLanding />) },
      { path: 'channel-vivart/browse', element: withSuspense(<ChannelVivartBrowsePage />) },
      { path: 'channel-vivart/:programme/:ep', element: withSuspense(<ChannelVivartVideo />) },
      { path: 'stories', element: withSuspense(<StoriesLibrary />) },
      { path: 'stories/:slug/:chapter', element: withSuspense(<StoryReader />) },
      { path: 'initiatives', element: withSuspense(<Initiatives />) },
      { path: 'initiatives/:slug', element: withSuspense(<InitiativeDetail />) },
      { path: 'waitlist', element: withSuspense(<Waitlist />) },
      { path: 'about', element: withSuspense(<About />) },
      { path: '*', element: withSuspense(<NotFound />) },
    ],
  },
  {
    path: '/admin/sign-in',
    element: withSuspense(<AdminSignIn />),
  },
  {
    path: '/admin',
    element: <AdminLayout />,
    children: [
      { index: true, element: withSuspense(<AdminOverview />) },
      { path: 'content', element: withSuspense(<AdminContent />) },
      { path: 'site', element: withSuspense(<AdminSite />) },
      { path: 'waitlist', element: withSuspense(<AdminWaitlist />) },
    ],
  },
])

export default function App() {
  return (
    <ToastProvider>
      <RouterProvider router={router} />
    </ToastProvider>
  )
}