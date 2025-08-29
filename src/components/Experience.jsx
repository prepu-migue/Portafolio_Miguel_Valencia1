import styled from "styled-components"
import Container from "./Container"
import Section from "./Section"

const ExperienceSection = styled(Section)`
  background: linear-gradient(135deg, #1e1b4b 0%, #111827 50%, #0f172a 100%);
  color: white;
  text-align: center;
  min-height: 100vh;
  display: flex;
  align-items: center;
  position: relative;
  overflow: hidden;

  /* Luces decorativas */
  &::before {
    content: '';
    position: absolute;
    top: -100px;
    left: -100px;
    width: 300px;
    height: 300px;
    background: radial-gradient(circle, rgba(59,130,246,0.3) 0%, transparent 70%);
    filter: blur(80px);
    z-index: 0;
  }
  &::after {
    content: '';
    position: absolute;
    bottom: -120px;
    right: -120px;
    width: 350px;
    height: 350px;
    background: radial-gradient(circle, rgba(236,72,153,0.3) 0%, transparent 70%);
    filter: blur(100px);
    z-index: 0;
  }
`

const ContentCard = styled.div`
  background: linear-gradient(135deg, 
    rgba(59, 130, 246, 0.1) 0%, 
    rgba(236, 72, 153, 0.08) 50%, 
    rgba(79, 70, 229, 0.1) 100%
  );
  backdrop-filter: blur(2px);
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 24px;
  padding: 2.5rem 2rem;
  margin: 2rem auto;
  max-width: 800px;
  position: relative;
  z-index: 1;
  box-shadow: 
    0 20px 60px rgba(0, 0, 0, 0.4),
    0 8px 32px rgba(59, 130, 246, 0.2),
    inset 0 1px 0 rgba(255, 255, 255, 0.1);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);

  &:hover {
    transform: translateY(-5px);
    box-shadow: 
      0 25px 80px rgba(0, 0, 0, 0.6),
      0 12px 40px rgba(236, 72, 153, 0.25),
      inset 0 1px 0 rgba(255, 255, 255, 0.15);
    border-color: rgba(255, 255, 255, 0.25);
  }
`

const Title = styled.h2`
  font-size: 2.5rem;
  margin-bottom: 2rem;
  font-weight: 800;
  background: linear-gradient(135deg, #ffffff, #e0e7ff, #c7d2fe);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  letter-spacing: -1px;
  line-height: 1.1;
`

const JobTitle = styled.h3`
  font-size: 1.4rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
  color: #fff;
  text-shadow: 0 0 8px rgba(59,130,246,0.6);
`

const Badge = styled.span`
  background: #28a745;
  color: white;
  padding: 0.3rem 0.8rem;
  border-radius: 20px;
  font-size: 0.9rem;
`

const Description = styled.p`
  font-size: 1.05rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.85);
  font-weight: 400;
  margin-top: 1rem;
`

const Experience = () => {
  return (
    <ExperienceSection>
      <Container>
        <Title>Experiencia</Title>

        <ContentCard>
          <JobTitle>
            Desarrollador Freelance <Badge type="freelance">Freelance</Badge>
          </JobTitle>
          <Description>
            Creación de aplicaciones móviles híbridas con React Native y Expo para clientes locales, incluyendo integración con bases de datos y autenticación segura.
          </Description>
        </ContentCard>

        <ContentCard>
          <JobTitle>
            Contribuidor Open Source <Badge type="community">Comunidad</Badge>
          </JobTitle>
          <Description>
            Participación en proyectos de código abierto en GitHub, aportando mejoras de documentación, optimización de código y desarrollo de nuevas funcionalidades.
          </Description>
        </ContentCard>
      </Container>
    </ExperienceSection>
  )
}

export default Experience
