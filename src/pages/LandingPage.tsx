import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router'
import styled from 'styled-components'
import { PrimaryButton } from '@/components/base'
import { InteractiveCanary } from '@/components/InteractiveCanary'

const LandingPage = () => {
  const navigate = useNavigate()
  const { search } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <Hero>
      <InteractiveCanary />
      <Introduction>
        <h1>A NEW SOCIETY</h1>
        <p>Explore our project and be part of this revolution</p>
        <PrimaryButton onClick={() => navigate('/guide' + search)}>Join Society</PrimaryButton>
      </Introduction>
    </Hero>
  )
}

const Hero = styled.main`
  position: relative;
  isolation: isolate;
  width: 100%;
  height: calc(100vh - 64px);
  height: calc(100dvh - 64px);

  @media (max-width: 991.98px) {
    height: calc(100vh - 56px);
    height: calc(100dvh - 56px);
  }
`

const Introduction = styled.div`
  position: relative;
  z-index: 1;
  padding: 40px 16px 0;
  text-align: center;
  pointer-events: none;

  h1 {
    margin: 0 0 12px;
    font-size: clamp(24px, 3vw, 36px);
  }

  p {
    margin: 0 0 20px;
    font-size: 14px;
    color: ${(props) => props.theme.colors.white};
  }

  button {
    padding: 12px 24px;
    pointer-events: auto;
  }

  @media (max-width: 768px) {
    padding-top: 28px;

    p {
      font-size: 12px;
      margin-bottom: 16px;
    }

    button {
      padding: 10px 20px;
    }
  }
`

export { LandingPage }
