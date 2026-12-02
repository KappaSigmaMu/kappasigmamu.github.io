import { Navigate, useLocation } from 'react-router'

const JourneyPage = () => {
  const { search, hash } = useLocation()
  return <Navigate replace to={{ pathname: '/profile', search, hash }} />
}

export { JourneyPage }
