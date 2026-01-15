import Hero from './components/Hero'
import About from './components/About'
import Features from './components/Features'
import Gallery from './components/Gallery'
import Download from './components/Download'
import Team from './components/Team'
import Documentation from './components/Documentation'
import ParallaxWrapper from './components/ParallaxWrapper'

export default function Home() {
  return (
    <ParallaxWrapper>
      <Hero />
      <About />
      <Features />
      <Gallery />
      <Download />
      <Team />
      <Documentation />
    </ParallaxWrapper>
  )
}
