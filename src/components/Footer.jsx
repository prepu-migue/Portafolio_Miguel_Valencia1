import styled from "styled-components" 
import Container from "./Container"

const Foot = styled.footer`
  background: linear-gradient(135deg, #1e1b4b 0%, #1e3a8a 50%, #0f172a 100%);
  padding: 2rem 0;
  margin-top: 2rem;
  text-align: center;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: -40px;
    left: -40px;
    width: 200px;
    height: 200px;
    background: radial-gradient(circle, rgba(147,51,234,0.25) 0%, transparent 70%);
    filter: blur(80px);
  }

  &::after {
    content: '';
    position: absolute;
    bottom: -40px;
    right: -40px;
    width: 200px;
    height: 200px;
    background: radial-gradient(circle, rgba(59,130,246,0.25) 0%, transparent 70%);
    filter: blur(80px);
  }
`

const Social = styled.div`
  display: flex;
  justify-content: center;
  gap: 2rem;
  margin-bottom: 1rem;

  a {
    font-size: 1.8rem;
    color: #60a5fa;
    transition: all 0.3s ease;
    text-shadow: 0 0 8px rgba(59, 130, 246, 0.6);

    &:hover {
      color: #a78bfa;
      transform: translateY(-4px);
      text-shadow: 0 0 15px rgba(147, 51, 234, 0.8);
    }
  }
`

const Copy = styled.p`
  font-size: 0.9rem;
  color: rgba(255,255,255,0.7);
  margin-top: 1rem;
`

const Footer = () => {
  return (
    <Foot>
      <Container>
        <Social>
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">🌐</a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">📸</a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">🐦</a>
        </Social>
        <Copy>© {new Date().getFullYear()} Mi Portafolio. Todos los derechos reservados.</Copy>
      </Container>
    </Foot>
  )
}

export default Footer
