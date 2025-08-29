import styled from "styled-components"
import Container from "./Container"
import Section from "./Section"

const SkillsSection = styled(Section)`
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
    top: -60px;
    left: -60px;
    width: 350px;
    height: 350px;
    background: radial-gradient(circle, rgba(147, 51, 234, 0.12) 0%, transparent 70%);
    filter: blur(90px);
    animation: orbit 10s linear infinite;
  }

  &::after {
    content: '';
    position: absolute;
    bottom: -100px;
    right: -100px;
    width: 400px;
    height: 400px;
    background: radial-gradient(circle, rgba(59, 130, 246, 0.15) 0%, transparent 70%);
    filter: blur(90px);
    animation: orbit 12s linear infinite reverse;
  }

  @keyframes orbit {
    0% { transform: rotate(0deg) translateX(20px) rotate(0deg); }
    100% { transform: rotate(360deg) translateX(20px) rotate(-360deg); }
  }
`

const SkillsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2.5rem;
  margin-top: 2.5rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`

const SkillCard = styled.div`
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
    height: 2px;
    background: linear-gradient(90deg, 
      transparent, 
      rgba(96, 165, 250, 0.8), 
      rgba(147, 51, 234, 0.8),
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
    bottom: 0;
    background: linear-gradient(135deg, 
      rgba(255, 255, 255, 0.02) 0%,
      transparent 50%,
      rgba(147, 51, 234, 0.02) 100%
    );
    border-radius: 24px;
    opacity: 0;
    transition: opacity 0.3s ease;
    z-index: -1;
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

const SkillTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 800;
  margin-bottom: 2rem;
  background: linear-gradient(135deg, #ffffff 0%, #e0e7ff 50%, #c7d2fe 100%);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  letter-spacing: -0.5px;
  position: relative;

  &::after {
    content: '';
    position: absolute;
    bottom: -8px;
    left: 50%;
    transform: translateX(-50%);
    width: 50px;
    height: 2px;
    background: linear-gradient(90deg, #3b82f6, #9333ea);
    border-radius: 1px;
    opacity: 0;
    transition: all 0.3s ease;
  }

  ${SkillCard}:hover & {
    &::after {
      opacity: 1;
      width: 70px;
    }
  }
`

const SkillList = styled.ul`
  list-style: none;
  padding: 0;
  text-align: left;

  li {
    margin-bottom: 1.2rem;
    padding-left: 2rem;
    position: relative;
    font-size: 1.05rem;
    color: rgba(255, 255, 255, 0.85);
    line-height: 1.6;
    font-weight: 400;
    letter-spacing: 0.3px;
    transition: all 0.3s ease;

    &::before {
      content: "◈";
      position: absolute;
      left: 0;
      top: 0;
      color: #60a5fa;
      font-size: 0.9rem;
      transition: all 0.3s ease;
      text-shadow: 0 0 8px rgba(96, 165, 250, 0.4);
    }

    &::after {
      content: '';
      position: absolute;
      left: 0;
      bottom: -2px;
      width: 0;
      height: 1px;
      background: linear-gradient(90deg, #3b82f6, transparent);
      transition: width 0.3s ease;
    }

    &:hover {
      color: rgba(255, 255, 255, 0.95);
      transform: translateX(4px);

      &::before {
        color: #a78bfa;
        transform: scale(1.2);
        text-shadow: 0 0 12px rgba(167, 139, 250, 0.6);
      }

      &::after {
        width: 100%;
      }
    }
  }

  ${SkillCard}:hover & li {
    &::before {
      animation: pulse 1s ease-in-out infinite;
    }
  }

  @keyframes pulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.1); }
  }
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
    animation: titleGlow 2.5s ease-in-out infinite;
  }

  @keyframes titleGlow {
    0%, 100% { 
      opacity: 0.7; 
      transform: translateX(-50%) scaleX(1);
      box-shadow: 0 0 10px rgba(59, 130, 246, 0.3);
    }
    50% { 
      opacity: 1; 
      transform: translateX(-50%) scaleX(1.3);
      box-shadow: 0 0 20px rgba(147, 51, 234, 0.5);
    }
  }

  @media (max-width: 768px) {
    font-size: 2.2rem;
    letter-spacing: -1px;
  }
`

const Skills = () => {
  return (
    <SkillsSection>
      <Container>
        <Title>HABILIDADES</Title>
        <SkillsGrid>
          <SkillCard>
            <SkillTitle>Habilidades Técnicas</SkillTitle>
            <SkillList>
              <li>Programación en Java, Python, JavaScript y C++</li>
              <li>Desarrollo web con HTML, CSS, React y Node.js</li>
              <li>Manejo de bases de datos: MySQL, PostgreSQL</li>
              <li>Control de versiones con Git y GitHub</li>
            </SkillList>
          </SkillCard>

          <SkillCard>
            <SkillTitle>Habilidades Blandas</SkillTitle>
            <SkillList>
              <li>Trabajo en equipo</li>
              <li>Comunicación efectiva</li>
              <li>Resolución de problemas</li>
              <li>Adaptabilidad y aprendizaje rápido</li>
            </SkillList>
          </SkillCard>
        </SkillsGrid>
      </Container>
    </SkillsSection>
  )
}

export default Skills