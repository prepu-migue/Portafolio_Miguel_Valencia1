import styled from "styled-components"
import Container from "./Container"
import Section from "./Section"

const HobbiesSection = styled(Section)`
  background: linear-gradient(135deg, #2d1b69 0%, #1e3a8a 50%, #0f172a 100%);
  color: white;
  text-align: center;
  min-height: 100vh;
  display: flex;
  align-items: center;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: -50px;
    left: -50px;
    width: 280px;
    height: 280px;
    background: radial-gradient(circle, rgba(147,51,234,0.2) 0%, transparent 70%);
    filter: blur(90px);
  }

  &::after {
    content: '';
    position: absolute;
    bottom: -60px;
    right: -60px;
    width: 280px;
    height: 280px;
    background: radial-gradient(circle, rgba(59,130,246,0.2) 0%, transparent 70%);
    filter: blur(90px);
  }
`

const HobbiesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
`

const HobbyCard = styled.div`
  background: linear-gradient(135deg, 
    rgba(59, 130, 246, 0.1) 0%, 
    rgba(147, 51, 234, 0.08) 50%, 
    rgba(79, 70, 229, 0.1) 100%
  );
  backdrop-filter: blur(18px);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 20px;
  padding: 2rem;
  text-align: center;
  box-shadow: 
    0 15px 40px rgba(0, 0, 0, 0.3),
    inset 0 1px 0 rgba(255, 255, 255, 0.1);
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-6px);
    box-shadow: 
      0 20px 50px rgba(0, 0, 0, 0.4),
      0 10px 30px rgba(59, 130, 246, 0.2);
  }
`

const HobbyIcon = styled.div`
  font-size: 2.5rem;
  margin-bottom: 1rem;
  color: #60a5fa;
`

const HobbyTitle = styled.h3`
  font-size: 1.1rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.9);
`

const Title = styled.h2`
  font-size: 2.5rem;
  font-weight: 800;
  margin-bottom: 2rem;
  background: linear-gradient(135deg, #ffffff, #e0e7ff, #c7d2fe);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`

const Hobbies = () => {
  return (
    <HobbiesSection>
      <Container>
        <Title>HOBBIES</Title>

        <HobbiesGrid>
          <HobbyCard>
            <HobbyIcon>🏀</HobbyIcon>
            <HobbyTitle>Jugar baloncesto</HobbyTitle>
          </HobbyCard>

          <HobbyCard>
            <HobbyIcon>📚</HobbyIcon>
            <HobbyTitle>Leer libros de tecnología, ciencia ficción y desarrollo personal</HobbyTitle>
          </HobbyCard>

          <HobbyCard>
            <HobbyIcon>🎧</HobbyIcon>
            <HobbyTitle>Escuchar música</HobbyTitle>
          </HobbyCard>

          <HobbyCard>
            <HobbyIcon>🕹️</HobbyIcon>
            <HobbyTitle>Explorar nuevas tecnologías y frameworks</HobbyTitle>
          </HobbyCard>
        </HobbiesGrid>
      </Container>
    </HobbiesSection>
  )
}

export default Hobbies
