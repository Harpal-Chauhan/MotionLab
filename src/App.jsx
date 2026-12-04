import FadeIn from './animation/FadeIn';
import { Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import SlideUp from './animation/SlideUp';
import ZoomIn from './animation/ZoomIn';
import Rotate from './animation/Rotate';
import Bounce from './animation/Bounce';
import Stagger from './animation/Stagger';
import SlideRight from './animation/SlideRight';
import Flip from './animation/Flip';
import Scale from './animation/Scale';
import Drag from './animation/Drag';
import Hover from './animation/Hover';
import ScrollReveal from './animation/ScrollReveal';
import ScrollParallax from './animation/ScrollParallax';
import TextReveal from './animation/TextReveal';
import MagneticButton from './animation/magneticButton';
import InfiniteLoop from './animation/InfiniteLoop';
import PageTransition from './animation/PageTransition';
import Playground from './pages/Playground';

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/animations/fade-in" element={<FadeIn />} />
      <Route path="/animations/slide-up" element={<SlideUp />} />
      <Route path="/animations/zoom-in" element={<ZoomIn />} />
      <Route path="/animations/rotate" element={<Rotate />} />
      <Route path="/animations/bounce" element={<Bounce />} />
      <Route path="/animations/stagger" element={<Stagger />} />
      <Route path="/animations/slide-left" element={<SlideRight />} />
      <Route path="/animations/flip" element={<Flip />} />
      <Route path="/animations/scale" element={<Scale />} />
      <Route path="/animations/drag" element={<Drag />} />
      <Route path="/animations/hover" element={<Hover />} />
      <Route path="/animations/scroll-reveal" element={<ScrollReveal />} />
      <Route path="/animations/scroll-parallax" element={<ScrollParallax />} />
      <Route path="/animations/text-reveal" element={<TextReveal />} />
      <Route path="/animations/infinite-loop" element={<InfiniteLoop />} />
      <Route path="/animations/magnetic-button" element={<MagneticButton />} />
      <Route path="/animations/page-transition" element={<PageTransition />} />
      <Route path="/playground" element={<Playground />} />
    </Routes>
  )
}

export default App