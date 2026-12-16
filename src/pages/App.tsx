import { lazy, Suspense } from 'react'
import { BrowserRouter, Outlet, Route, Routes, useLocation } from 'react-router'
import { createGlobalStyle, ThemeProvider } from 'styled-components'
import { AnatomyPage } from './AnatomyPage'
import { BlockchainPage } from './BlockchainPage'
import { CyborgGuidePage } from './CyborgGuidePage'
import { ExplorePage } from './explore/ExplorePage'
import { FuturivelPage } from './FuturivelPage'
import { GilbertoGilPage } from './GilbertoGilPage'
import { JourneyPage } from './JourneyPage'
import { LandingPage } from './LandingPage'
import { ProfilePage } from './ProfilePage'
import { WelcomePage } from './WelcomePage'
import { WikiPage } from './WikiPage'
import { AccountContextProvider } from '@/account/AccountContext'
import { ChainProvider } from '@/chain/ChainProvider'
import { SocietyProvider } from '@/chain/society/SocietyContext'
import { Navbar } from '@/components/Navbar'
import { GlobalStyle } from '@/styles/globalStyle'
import { Theme } from '@/styles/Theme'

/** Dev tool: the import is dropped from production builds. */
const NotificationsLabPage =
  process.env.NODE_ENV === 'production'
    ? null
    : lazy(() => import('./NotificationsLabPage').then((module) => ({ default: module.NotificationsLabPage })))

const AppNavigation = () => {
  const location = useLocation()
  const isScrollLockedPage =
    location.pathname === '/' || location.pathname === '' || location.pathname === '/blockchain'

  return (
    <>
      {isScrollLockedPage && <LandingPageScrollLock />}
      <Navbar showAccount showNavLinks showBrandIcon />
      <Outlet />
    </>
  )
}

const LandingPageScrollLock = createGlobalStyle`
  body {
    overflow: hidden;
  }
`

const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppNavigation />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/gilbertogil" element={<GilbertoGilPage />} />
          <Route path="/anatomy" element={<AnatomyPage />} />
          <Route path="/blockchain" element={<BlockchainPage />} />
          <Route path="/welcome" element={<WelcomePage />} />
          <Route path="/journey" element={<JourneyPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/account" element={<JourneyPage />} />
          <Route path="/explore/*" element={<ExplorePage />} />
          <Route path="/guide" element={<CyborgGuidePage />} />
          <Route path="/futurivel" element={<FuturivelPage />} />
          <Route path="/wiki" element={<WikiPage />} />
          {NotificationsLabPage && <Route path="/lab/notifications" element={<NotificationsLabPage />} />}
          <Route path="*" element={<>NOT FOUND</>} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

const App = () => (
  <ChainProvider chain="assetHub" showLoading>
    <ChainProvider chain="people">
      <SocietyProvider>
        <AccountContextProvider>
          <GlobalStyle />
          <ThemeProvider theme={Theme}>
            <GlobalStyle />
            <Suspense fallback={<p>ERROR/LOADING...</p>}>
              <AppRouter />
            </Suspense>
          </ThemeProvider>
        </AccountContextProvider>
      </SocietyProvider>
    </ChainProvider>
  </ChainProvider>
)

export { App }
