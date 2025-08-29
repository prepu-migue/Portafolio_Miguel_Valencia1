import styled from "styled-components"
import Container from "./Container"
import Section from "./Section"

const EducationSection = styled(Section)`
  background: linear-gradient(135deg, #0f172a 0%, #1e3a8a 30%, #2d1b69 70%, #0f172a 100%);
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
      radial-gradient(circle at 25% 25%, rgba(147, 51, 234, 0.08) 0%, transparent 50%),
      radial-gradient(circle at 75% 75%, rgba(59, 130, 246, 0.1) 0%, transparent 50%),
      radial-gradient(circle at 50% 50%, rgba(236, 72, 153, 0.06) 0%, transparent 50%);
    animation: backgroundShift 20s ease-in-out infinite;
  }

  @keyframes backgroundShift {
    0%, 100% { opacity: 1; }
    33% { opacity: 0.8; }
    66% { opacity: 0.9; }
  }
`

const ContentCard = styled.div`
  background: linear-gradient(135deg, 
    rgba(59, 130, 246, 0.08) 0%, 
    rgba(147, 51, 234, 0.06) 30%,
    rgba(236, 72, 153, 0.08) 60%,
    rgba(79, 70, 229, 0.06) 100%
  );
  backdrop-filter: blur(25px);
  -webkit-backdrop-filter: blur(25px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 32px;
  padding: 4rem 3rem;
  max-width: 900px;
  margin: 0 auto;
  box-shadow: 
    0 25px 80px rgba(0, 0, 0, 0.3),
    0 10px 40px rgba(59, 130, 246, 0.1),
    inset 0 2px 0 rgba(255, 255, 255, 0.05),
    inset 0 -2px 0 rgba(147, 51, 234, 0.05);
  position: relative;
  z-index: 1;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(135deg, 
      rgba(255, 255, 255, 0.02) 0%,
      transparent 50%,
      rgba(96, 165, 250, 0.02) 100%
    );
    border-radius: 32px;
    z-index: -1;
    opacity: 0;
    transition: opacity 0.3s ease;
  }

  &::after {
    content: '';
    position: absolute;
    top: -2px;
    left: -2px;
    right: -2px;
    bottom: -2px;
    background: linear-gradient(45deg, 
      rgba(59, 130, 246, 0.2), 
      rgba(147, 51, 234, 0.2), 
      rgba(236, 72, 153, 0.2),
      rgba(59, 130, 246, 0.2)
    );
    border-radius: 32px;
    z-index: -2;
    opacity: 0;
    filter: blur(10px);
    transition: opacity 0.3s ease;
    animation: borderRotate 3s linear infinite;
  }

  @keyframes borderRotate {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }

  &:hover {
    transform: translateY(-8px) scale(1.01);
    box-shadow: 
      0 35px 100px rgba(0, 0, 0, 0.4),
      0 15px 50px rgba(59, 130, 246, 0.2),
      0 8px 25px rgba(147, 51, 234, 0.15);
    border-color: rgba(255, 255, 255, 0.12);

    &::before {
      opacity: 1;
    }

    &::after {
      opacity: 0.3;
    }
  }

  @media (max-width: 768px) {
    margin: 1rem;
    padding: 2.5rem 2rem;
  }
`

const Title = styled.h2`
  font-size: 2.8rem;
  margin-bottom: 2.5rem;
  font-weight: 900;
  background: linear-gradient(135deg, #ffffff 0%, #e0e7ff 30%, #c7d2fe 70%, #a78bfa 100%);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  letter-spacing: -2px;
  line-height: 1.1;
  position: relative;

  &::after {
    content: '';
    position: absolute;
    bottom: -15px;
    left: 50%;
    transform: translateX(-50%);
    width: 120px;
    height: 3px;
    background: linear-gradient(90deg, #3b82f6, #9333ea, #ec4899);
    border-radius: 2px;
    animation: titleGradient 4s ease-in-out infinite;
  }

  @keyframes titleGradient {
    0%, 100% { 
      opacity: 0.7; 
      transform: translateX(-50%) scaleX(1);
      filter: hue-rotate(0deg);
    }
    50% { 
      opacity: 1; 
      transform: translateX(-50%) scaleX(1.5);
      filter: hue-rotate(90deg);
    }
  }

  @media (max-width: 768px) {
    font-size: 2.2rem;
    letter-spacing: -1px;
  }
`

const EducationItem = styled.div`
  margin-bottom: 2rem;
  text-align: left;
  position: relative;
  padding-left: 2rem;

  &::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0.5rem;
    width: 12px;
    height: 12px;
    background: linear-gradient(135deg, #3b82f6, #9333ea);
    border-radius: 50%;
    box-shadow: 
      0 0 0 3px rgba(59, 130, 246, 0.2),
      0 0 12px rgba(59, 130, 246, 0.4);
    animation: pulse 2s ease-in-out infinite;
  }

  @keyframes pulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.1); }
  }

  &::after {
    content: '';
    position: absolute;
    left: 5px;
    top: 1.5rem;
    width: 2px;
    height: calc(100% - 1rem);
    background: linear-gradient(180deg, 
      rgba(59, 130, 246, 0.3) 0%,
      rgba(147, 51, 234, 0.2) 50%,
      transparent 100%
    );
    border-radius: 1px;
  }

  &:last-child::after {
    display: none;
  }
`

const DegreeTitle = styled.h3`
  font-size: 1.4rem;
  font-weight: 800;
  margin-bottom: 0.8rem;
  background: linear-gradient(135deg, #ffffff 0%, #e0e7ff 50%, #c7d2fe 100%);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  letter-spacing: -0.5px;
  position: relative;

  &::after {
    content: '';
    position: absolute;
    bottom: -3px;
    left: 0;
    width: 50px;
    height: 2px;
    background: linear-gradient(90deg, #3b82f6, #9333ea);
    border-radius: 1px;
    opacity: 0;
    transition: all 0.3s ease;
  }

  ${EducationItem}:hover & {
    &::after {
      opacity: 1;
      width: 80px;
    }
  }
`

const Institution = styled.p`
  font-size: 1.15rem;
  font-weight: 600;
  color: rgba(96, 165, 250, 0.9);
  margin-bottom: 1rem;
  letter-spacing: 0.3px;
`

const Description = styled.p`
  font-size: 1.05rem;
  line-height: 1.8;
  color: rgba(255, 255, 255, 0.8);
  font-weight: 400;
  margin-bottom: 1.2rem;
  letter-spacing: 0.3px;
  transition: color 0.3s ease;

  &:last-child {
    margin-bottom: 0;
  }

  ${EducationItem}:hover & {
    color: rgba(255, 255, 255, 0.9);
  }

  @media (max-width: 768px) {
    font-size: 1rem;
    line-height: 1.7;
  }
`

const Education = () => {
  return (
    <EducationSection>
      <Container>
        <ContentCard>
          <Title>Educación y Experiencia</Title>
          
          <EducationItem>
            <DegreeTitle>Ingeniería en Sistemas</DegreeTitle>
            <Institution>Universidad EAFIT</Institution>
            <Description>
              Formación integral en desarrollo de software, arquitectura de sistemas y gestión de proyectos tecnológicos.
            </Description>
          </EducationItem>

          <EducationItem>
            <DegreeTitle>Experiencia Práctica</DegreeTitle>
            <Institution>Proyectos Académicos y Personales</Institution>
            <Description>
              Experiencia en desarrollo de software, bases de datos relacionales y no relacionales, 
              y gestión de proyectos tecnológicos con metodologías ágiles.
            </Description>
          </EducationItem>

          <EducationItem>
            <DegreeTitle>Desarrollo de Aplicaciones</DegreeTitle>
            <Institution>Proyectos Web y Móviles</Institution>
            <Description>
              Participación en proyectos académicos y personales orientados al diseño y desarrollo 
              de aplicaciones web modernas y aplicaciones móviles multiplataforma.
            </Description>
          </EducationItem>
        </ContentCard>
      </Container>
    </EducationSection>
  )
}

export default Education