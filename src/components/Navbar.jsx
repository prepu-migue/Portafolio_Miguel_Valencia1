import styled from "styled-components"
import { useState, useEffect } from "react"

const Nav = styled.nav`
  position: fixed;
  top: 1.5rem;
  left: 50%;
  transform: translateX(-50%);
  width: 90%;
  max-width: 1200px;
  background: linear-gradient(135deg, 
    rgba(15, 23, 42, 0.95) 0%, 
    rgba(30, 58, 138, 0.95) 30%,
    rgba(45, 27, 105, 0.95) 70%,
    rgba(15, 23, 42, 0.95) 100%
  );
  backdrop-filter: blur(25px);
  -webkit-backdrop-filter: blur(25px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 24px;
  color: white;
  padding: 0.8rem 2rem;
  z-index: 1000;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 
    0 8px 32px rgba(0, 0, 0, 0.3),
    0 2px 8px rgba(59, 130, 246, 0.1),
    inset 0 1px 0 rgba(255, 255, 255, 0.05);
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(135deg, 
      rgba(96, 165, 250, 0.03) 0%, 
      rgba(147, 51, 234, 0.05) 50%, 
      rgba(79, 70, 229, 0.03) 100%
    );
    border-radius: 24px;
    z-index: -1;
    opacity: ${props => props.scrolled ? '1' : '0.7'};
    transition: opacity 0.3s ease;
  }

  &:hover {
    transform: translateX(-50%) translateY(-2px);
    box-shadow: 
      0 12px 48px rgba(0, 0, 0, 0.4),
      0 4px 16px rgba(59, 130, 246, 0.2),
      inset 0 1px 0 rgba(255, 255, 255, 0.08);
    border-color: rgba(255, 255, 255, 0.12);
  }

  @media (max-width: 768px) {
    width: 95%;
    padding: 0.7rem 1.5rem;
    top: 1rem;
  }
`

const BrandTitle = styled.h2`
  font-family: 'Inter', 'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif;
  font-weight: 800;
  font-size: 1.6rem;
  background: linear-gradient(135deg, #ffffff 0%, #e0e7ff 50%, #c7d2fe 100%);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin: 0;
  letter-spacing: -1px;
  transition: all 0.3s ease;
  cursor: pointer;
  position: relative;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -2px;
    left: 0;
    width: 0;
    height: 2px;
    background: linear-gradient(90deg, #3b82f6, #9333ea);
    transition: width 0.3s ease;
    border-radius: 1px;
  }

  &:hover {
    background: linear-gradient(135deg, #ffffff 0%, #ddd6fe 50%, #a78bfa 100%);
    background-clip: text;
    -webkit-background-clip: text;
    transform: scale(1.02);
    
    &::after {
      width: 100%;
    }
  }

  @media (max-width: 768px) {
    font-size: 1.4rem;
  }
`

const NavLinks = styled.ul`
  list-style: none;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 0.5rem;
  margin: 0;
  padding: 0;
  
  @media (max-width: 768px) {
    gap: 0.3rem;
  }
`

const NavItem = styled.li`
  position: relative;
  
  a {
    color: rgba(255, 255, 255, 0.85);
    text-decoration: none;
    font-family: 'Inter', 'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif;
    font-weight: 600;
    font-size: 0.9rem;
    letter-spacing: 0.5px;
    padding: 0.6rem 1.2rem;
    border-radius: 16px;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    position: relative;
    overflow: hidden;
    cursor: pointer;
    display: block;
    background: ${props => props.active ? 
      'linear-gradient(135deg, rgba(59, 130, 246, 0.15), rgba(147, 51, 234, 0.15))' : 
      'transparent'
    };
    border: 1px solid ${props => props.active ? 
      'rgba(255, 255, 255, 0.1)' : 
      'transparent'
    };

    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: -100%;
      width: 100%;
      height: 100%;
      background: linear-gradient(90deg, 
        transparent, 
        rgba(255, 255, 255, 0.08), 
        transparent
      );
      transition: left 0.5s ease;
    }

    &::after {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(135deg, 
        rgba(96, 165, 250, 0.1), 
        rgba(167, 139, 250, 0.08)
      );
      opacity: 0;
      transition: opacity 0.3s ease;
      border-radius: 16px;
      z-index: -1;
    }

    &:hover {
      color: #ffffff;
      transform: translateY(-1px);
      text-shadow: 0 2px 8px rgba(255, 255, 255, 0.25);
      background: linear-gradient(135deg, 
        rgba(59, 130, 246, 0.2), 
        rgba(147, 51, 234, 0.15)
      );
      border-color: rgba(255, 255, 255, 0.15);
      box-shadow: 
        0 4px 16px rgba(59, 130, 246, 0.15),
        inset 0 1px 0 rgba(255, 255, 255, 0.1);
      
      &::before {
        left: 100%;
      }
      
      &::after {
        opacity: 1;
      }
    }

    &:active {
      transform: translateY(0);
    }
  }

  @media (max-width: 768px) {
    a {
      padding: 0.5rem 0.8rem;
      font-size: 0.85rem;
    }
  }
`

const NavContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: relative;
  width: 100%;
`

const Navbar = () => {
  const [activeSection, setActiveSection] = useState('inicio');
  const [scrolled, setScrolled] = useState(false);

  // Detectar scroll para cambios visuales
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Función para hacer smooth scroll
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 120;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
      setActiveSection(sectionId);
    }
  };

  // Detectar sección activa basada en scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['inicio', 'proyectos', 'contacto'];
      const scrollPosition = window.scrollY + 150;

      for (let section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetBottom = offsetTop + element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <Nav scrolled={scrolled}>
      <NavContainer>
        <BrandTitle onClick={() => scrollToSection('inicio')}>
          Portfolio
        </BrandTitle>
        <NavLinks>
          <NavItem active={activeSection === 'inicio'}>
            <a onClick={() => scrollToSection('inicio')}>
              Inicio
            </a>
          </NavItem>
          <NavItem active={activeSection === 'proyectos'}>
            <a onClick={() => scrollToSection('proyectos')}>
              Proyectos
            </a>
          </NavItem>
          <NavItem active={activeSection === 'contacto'}>
            <a onClick={() => scrollToSection('contacto')}>
              Contacto
            </a>
          </NavItem>
        </NavLinks>
      </NavContainer>
    </Nav>
  )
}

export default Navbar