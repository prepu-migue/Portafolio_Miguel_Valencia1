import styled from "styled-components"
import Container from "./Container"
import Section from "./Section"

const IntroSection = styled(Section)`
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
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: 
      radial-gradient(circle at 20% 80%, rgba(120, 119, 198, 0.1) 0%, transparent 50%),
      radial-gradient(circle at 80% 20%, rgba(59, 130, 246, 0.1) 0%, transparent 50%),
      radial-gradient(circle at 40% 40%, rgba(147, 51, 234, 0.05) 0%, transparent 50%);
  }
`

const ContentCard = styled.div`
  background: linear-gradient(135deg, 
    rgba(59, 130, 246, 0.1) 0%, 
    rgba(147, 51, 234, 0.08) 50%, 
    rgba(79, 70, 229, 0.1) 100%
  );
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 24px;
  padding: 3rem 2.5rem;
  max-width: 700px;
  margin: 0 auto;
  box-shadow: 
    0 20px 60px rgba(0, 0, 0, 0.3),
    0 8px 32px rgba(59, 130, 246, 0.1),
    inset 0 1px 0 rgba(255, 255, 255, 0.1);
  position: relative;
  z-index: 1;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);

  &:hover {
    transform: translateY(-5px);
    box-shadow: 
      0 25px 80px rgba(0, 0, 0, 0.4),
      0 12px 40px rgba(59, 130, 246, 0.2),
      inset 0 1px 0 rgba(255, 255, 255, 0.15);
    border-color: rgba(255, 255, 255, 0.15);
  }

  @media (max-width: 768px) {
    margin: 1rem;
    padding: 2rem 1.5rem;
  }
`

const ProfileSection = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 2rem;
`

const ProfileImage = styled.div`
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: linear-gradient(135deg, #3b82f6, #9333ea, #4f46e5);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1rem;
  box-shadow: 
    0 8px 32px rgba(59, 130, 246, 0.3),
    0 4px 16px rgba(147, 51, 234, 0.2),
    inset 0 2px 0 rgba(255, 255, 255, 0.2);
  position: relative;
  transition: all 0.3s ease;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: -3px;
    left: -3px;
    right: -3px;
    bottom: -3px;
    background: linear-gradient(45deg, #3b82f6, #9333ea, #4f46e5, #3b82f6);
    border-radius: 50%;
    z-index: -1;
    animation: rotate 3s linear infinite;
  }

  &:hover {
    transform: scale(1.05);
    box-shadow: 
      0 12px 40px rgba(59, 130, 246, 0.4),
      0 6px 20px rgba(147, 51, 234, 0.3);
  }

  @keyframes rotate {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 50%;
    position: relative;
    z-index: 1;
  }
`

const ProfileName = styled.p`
  font-size: 1.1rem;
  font-weight: 600;
  font-family: 'Inter', 'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif;
  color: rgba(255, 255, 255, 0.9);
  margin: 0;
  letter-spacing: 0.5px;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
`

const Title = styled.h1`
  font-size: 3rem;
  margin-bottom: 1rem;
  font-weight: 800;
  font-family: 'Inter', 'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif;
  background: linear-gradient(135deg, #ffffff, #e0e7ff, #c7d2fe);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  letter-spacing: -1px;
  line-height: 1.1;

  @media (max-width: 768px) {
    font-size: 2.2rem;
  }
`

const Subtitle = styled.p`
  font-size: 1.3rem;
  margin-bottom: 2rem;
  font-weight: 500;
  font-family: 'Inter', 'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif;
  color: rgba(255, 255, 255, 0.85);
  letter-spacing: 0.5px;

  @media (max-width: 768px) {
    font-size: 1.1rem;
  }
`

const Introduction = styled.p`
  font-size: 1.1rem;
  line-height: 1.7;
  font-family: 'Inter', 'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif;
  color: rgba(255, 255, 255, 0.8);
  font-weight: 400;
  letter-spacing: 0.3px;

  @media (max-width: 768px) {
    font-size: 1rem;
    line-height: 1.6;
  }
`

const HomeIntro = () => {
  return (
    <IntroSection>
      <Container>
        <ContentCard>
          <ProfileSection>
            <ProfileImage>
              <img src="/profile-photo.jpg" alt="Miguel Ángel Valencia Toro" />
            </ProfileImage>
            <ProfileName>Migue</ProfileName>
          </ProfileSection>
          <Title>Portafolio Web</Title>
          <Subtitle>Programador e Ingeniero</Subtitle>
          <Introduction>
            Hola, soy Miguel Ángel Valencia Toro, Ingeniero en Sistemas apasionado por la tecnología y el desarrollo de soluciones innovadoras. Me gusta aprender constantemente y aplicar mis conocimientos para crear proyectos que aporten valor y mejoren la vida de las personas.
          </Introduction>
        </ContentCard>
      </Container>
    </IntroSection>
  )
}

export default HomeIntro