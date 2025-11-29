import './App.css'
import GeneralInfo from './components/GeneralInfo.jsx'
import Education from './components/Education.jsx'
import Experience from './components/Experience.jsx'
import SectionWrapper from './components/SectionWrapper.jsx'


function App() {
  return (
    <>
      <SectionWrapper title="Personal Information">
      <GeneralInfo />
    </SectionWrapper>

    <SectionWrapper title="Education">
      <Education />
    </SectionWrapper>

    <SectionWrapper title="Experiences">
      <Experience />
    </SectionWrapper>
    </>
  );
}

export default App
