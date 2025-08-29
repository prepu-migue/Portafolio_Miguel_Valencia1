import styled from "styled-components"
import Container from "./Container"
import Section from "./Section"

const ProjectsSection = styled(Section)`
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
    top: -100px;
    left: -100px;
    width: 400px;
    height: 400px;
    background: radial-gradient(circle, rgba(147, 51, 234, 0.15) 0%, transparent 70%);
    filter: blur(100px);
    animation: pulse 4s ease-in-out infinite;
  }

  &::after {
    content: '';
    position: absolute;
    bottom: -100px;
    right: -100px;
    width: 400px;
    height: 400px;
    background: radial-gradient(circle, rgba(59, 130, 246, 0.12) 0%, transparent 70%);
    filter: blur(100px);
    animation: pulse 4s ease-in-out infinite reverse;
  }

  @keyframes pulse {
    0%, 100% { opacity: 0.7; transform: scale(1); }
    50% { opacity: 1; transform: scale(1.1); }
  }
`

const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 2.5rem;
  margin-top: 2.5rem;

  @media (min-width: 768px) {
    grid-template-columns: 1fr;
    grid-template-rows: auto auto;
  }
`

const Row = styled.div`
  display: grid;
  gap: 2.5rem;

  &:first-child {
    grid-template-columns: 1fr;
  }

  &:last-child {
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  }

  @media (max-width: 768px) {
    &:last-child {
      grid-template-columns: 1fr;
    }
  }
`

const ProjectCard = styled.div`
  background: linear-gradient(135deg, 
    rgba(59, 130, 246, 0.08) 0%, 
    rgba(147, 51, 234, 0.06) 30%,
    rgba(236, 72, 153, 0.08) 60%,
    rgba(79, 70, 229, 0.06) 100%
  );
  backdrop-filter: blur(25px);
  -webkit-backdrop-filter: blur(25px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 24px;
  padding: 2.5rem;
  box-shadow: 
    0 20px 60px rgba(0, 0, 0, 0.3),
    0 8px 32px rgba(59, 130, 246, 0.1),
    inset 0 1px 0 rgba(255, 255, 255, 0.05);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, 
      transparent, 
      rgba(255, 255, 255, 0.03), 
      transparent
    );
    transition: left 0.8s ease;
  }

  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(96, 165, 250, 0.5), transparent);
    opacity: 0;
    transition: opacity 0.3s ease;
  }

  &:hover {
    transform: translateY(-8px) scale(1.02);
    box-shadow: 
      0 30px 80px rgba(0, 0, 0, 0.4),
      0 12px 40px rgba(59, 130, 246, 0.15),
      0 6px 20px rgba(147, 51, 234, 0.1);
    border-color: rgba(255, 255, 255, 0.12);

    &::before {
      left: 100%;
    }

    &::after {
      opacity: 1;
    }
  }
`

const ProjectImage = styled.div`
  width: 100%;
  height: 200px;
  border-radius: 16px;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3.5rem;
  background: linear-gradient(135deg, 
    rgba(96, 165, 250, 0.1) 0%,
    rgba(147, 51, 234, 0.08) 50%,
    rgba(236, 72, 153, 0.1) 100%
  );
  border: 1px solid rgba(255, 255, 255, 0.05);
  position: relative;
  overflow: hidden;
  transition: all 0.3s ease;

  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 120%;
    height: 120%;
    background: radial-gradient(circle, rgba(96, 165, 250, 0.1) 0%, transparent 70%);
    transform: translate(-50%, -50%);
    opacity: 0;
    transition: opacity 0.3s ease;
  }

  &:hover {
    transform: scale(1.02);
    
    &::before {
      opacity: 1;
    }
  }
`

const ProjectTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 800;
  margin-bottom: 1rem;
  background: linear-gradient(135deg, #ffffff 0%, #e0e7ff 50%, #c7d2fe 100%);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  letter-spacing: -0.5px;
  line-height: 1.2;
  position: relative;

  &::after {
    content: '';
    position: absolute;
    bottom: -4px;
    left: 0;
    width: 40px;
    height: 2px;
    background: linear-gradient(90deg, #3b82f6, #9333ea);
    border-radius: 1px;
    opacity: 0;
    transition: all 0.3s ease;
  }

  ${ProjectCard}:hover & {
    &::after {
      opacity: 1;
      width: 60px;
    }
  }
`

const ProjectDescription = styled.p`
  font-size: 1.05rem;
  color: rgba(255, 255, 255, 0.85);
  line-height: 1.7;
  font-weight: 400;
  letter-spacing: 0.3px;
`

const Title = styled.h2`
  font-size: 2.8rem;
  font-weight: 900;
  margin-bottom: 2rem;
  background: linear-gradient(135deg, #ffffff 0%, #e0e7ff 30%, #c7d2fe 70%, #a78bfa 100%);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  letter-spacing: -2px;
  position: relative;

  &::after {
    content: '';
    position: absolute;
    bottom: -12px;
    left: 50%;
    transform: translateX(-50%);
    width: 100px;
    height: 3px;
    background: linear-gradient(90deg, #3b82f6, #9333ea, #ec4899);
    border-radius: 2px;
    animation: titleShimmer 3s ease-in-out infinite;
  }

  @keyframes titleShimmer {
    0%, 100% { opacity: 0.7; transform: translateX(-50%) scaleX(1); }
    50% { opacity: 1; transform: translateX(-50%) scaleX(1.3); }
  }

  @media (max-width: 768px) {
    font-size: 2.2rem;
    letter-spacing: -1px;
  }
`

const Projects = () => {
  return (
    <ProjectsSection id="proyectos">
      <Container>
        <Title>PROYECTOS</Title>

        <ProjectsGrid>
          <Row>
            <ProjectCard>
              <ProjectImage>📋</ProjectImage>
              <ProjectTitle>Gestor de Tareas Web</ProjectTitle>
              <ProjectDescription>
                Aplicación desarrollada con React y Node.js para organizar tareas de forma eficiente. 
                Incluye autenticación de usuarios, notificaciones en tiempo real y sincronización en la nube.
              </ProjectDescription>
            </ProjectCard>
          </Row>

          <Row>
            <ProjectCard>
              <ProjectImage>🎓</ProjectImage>
              <ProjectTitle>Sistema de Control Académico</ProjectTitle>
              <ProjectDescription>
                Proyecto universitario para gestionar estudiantes, notas y asistencia. 
                Desarrollado con tecnologías modernas para optimizar la administración educativa.
              </ProjectDescription>
            </ProjectCard>

            <ProjectCard>
              <ProjectImage>📰</ProjectImage>
              <ProjectTitle>App de Noticias Personalizada</ProjectTitle>
              <ProjectDescription>
                Aplicación móvil que filtra noticias según los intereses del usuario. 
                Integra APIs de múltiples fuentes y algoritmos de recomendación inteligente.
              </ProjectDescription>
            </ProjectCard>
          </Row>
        </ProjectsGrid>
      </Container>
    </ProjectsSection>
  )
}

export default Projects