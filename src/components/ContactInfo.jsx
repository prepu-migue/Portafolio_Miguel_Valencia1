import styled from "styled-components"
import Container from "./Container"
import Section from "./Section"

const ContactSection = styled(Section)`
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
    top: -80px;
    left: -80px;
    width: 350px;
    height: 350px;
    background: radial-gradient(circle, rgba(236, 72, 153, 0.12) 0%, transparent 70%);
    filter: blur(100px);
    animation: float 8s ease-in-out infinite;
  }

  &::after {
    content: '';
    position: absolute;
    bottom: -80px;
    right: -80px;
    width: 350px;
    height: 350px;
    background: radial-gradient(circle, rgba(59, 130, 246, 0.15) 0%, transparent 70%);
    filter: blur(100px);
    animation: float 8s ease-in-out infinite reverse;
  }

  @keyframes float {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    33% { transform: translateY(-15px) rotate(120deg); }
    66% { transform: translateY(10px) rotate(240deg); }
  }
`

const ContactGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
  margin-top: 2.5rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
`

const ContactCard = styled.div`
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
  padding: 2.5rem 2rem;
  box-shadow: 
    0 20px 60px rgba(0, 0, 0, 0.25),
    0 8px 32px rgba(59, 130, 246, 0.1),
    inset 0 1px 0 rgba(255, 255, 255, 0.05);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  text-align: center;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 1px;
    background: linear-gradient(90deg, 
      transparent, 
      rgba(96, 165, 250, 0.8), 
      rgba(147, 51, 234, 0.8),
      transparent
    );
    transition: left 0.6s ease;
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
      rgba(96, 165, 250, 0.02) 100%
    );
    border-radius: 24px;
    opacity: 0;
    transition: opacity 0.3s ease;
    z-index: -1;
  }

  &:hover {
    transform: translateY(-8px) scale(1.03);
    box-shadow: 
      0 30px 80px rgba(0, 0, 0, 0.4),
      0 12px 40px rgba(59, 130, 246, 0.2),
      0 6px 20px rgba(147, 51, 234, 0.15);
    border-color: rgba(255, 255, 255, 0.15);

    &::before {
      left: 100%;
    }

    &::after {
      opacity: 1;
    }
  }
`

const ContactIcon = styled.div`
  font-size: 3rem;
  margin-bottom: 1.5rem;
  background: linear-gradient(135deg, #60a5fa 0%, #a78bfa 50%, #ec4899 100%);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: 0 0 20px rgba(96, 165, 250, 0.3);
  transition: all 0.3s ease;
  position: relative;

  &::after {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 80px;
    height: 80px;
    background: radial-gradient(circle, rgba(96, 165, 250, 0.1) 0%, transparent 70%);
    transform: translate(-50%, -50%);
    border-radius: 50%;
    opacity: 0;
    transition: all 0.3s ease;
    z-index: -1;
  }

  ${ContactCard}:hover & {
    transform: scale(1.1) rotateY(180deg);
    
    &::after {
      opacity: 1;
      transform: translate(-50%, -50%) scale(1.2);
    }
  }
`

const ContactTitle = styled.h3`
  font-size: 1.3rem;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 0.8rem;
  letter-spacing: 0.5px;
  position: relative;

  &::after {
    content: '';
    position: absolute;
    bottom: -4px;
    left: 50%;
    transform: translateX(-50%);
    width: 30px;
    height: 2px;
    background: linear-gradient(90deg, #3b82f6, #9333ea);
    border-radius: 1px;
    opacity: 0;
    transition: all 0.3s ease;
  }

  ${ContactCard}:hover & {
    &::after {
      opacity: 1;
      width: 50px;
    }
  }
`

const ContactText = styled.p`
  font-size: 1.05rem;
  color: rgba(255, 255, 255, 0.85);
  font-weight: 500;
  letter-spacing: 0.3px;
  transition: all 0.3s ease;

  ${ContactCard}:hover & {
    color: rgba(255, 255, 255, 0.95);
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
    width: 120px;
    height: 3px;
    background: linear-gradient(90deg, #3b82f6, #9333ea, #ec4899);
    border-radius: 2px;
    animation: titlePulse 2s ease-in-out infinite;
  }

  @keyframes titlePulse {
    0%, 100% { opacity: 0.7; transform: translateX(-50%) scaleX(1); }
    50% { opacity: 1; transform: translateX(-50%) scaleX(1.2); }
  }

  @media (max-width: 768px) {
    font-size: 2.2rem;
    letter-spacing: -1px;
  }
`

const ContactInfo = () => {
  return (
    <ContactSection id="contacto">
      <Container>
        <Title>INFORMACIÓN DE CONTACTO</Title>

        <ContactGrid>
          <ContactCard>
            <ContactIcon>📧</ContactIcon>
            <ContactTitle>Email</ContactTitle>
            <ContactText>kkss12ssaj@gmail.com</ContactText>
          </ContactCard>

          <ContactCard>
            <ContactIcon>📱</ContactIcon>
            <ContactTitle>Teléfono</ContactTitle>
            <ContactText>+57 3053189818</ContactText>
          </ContactCard>

          <ContactCard>
            <ContactIcon>🌐</ContactIcon>
            <ContactTitle>LinkedIn</ContactTitle>
            <ContactText>linkedin.com/in/mi-perfil</ContactText>
          </ContactCard>

          <ContactCard>
            <ContactIcon>💻</ContactIcon>
            <ContactTitle>GitHub</ContactTitle>
            <ContactText>github.com/miusuario</ContactText>
          </ContactCard>
        </ContactGrid>
      </Container>
    </ContactSection>
  )
}

export default ContactInfo