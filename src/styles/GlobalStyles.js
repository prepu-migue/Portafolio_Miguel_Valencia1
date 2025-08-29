import { createGlobalStyle } from "styled-components"

const GlobalStyles = createGlobalStyle`
  /* Enhanced global styles with modern purple-blue theme */
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap');

  *, *::before, *::after {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html {
    scroll-behavior: smooth;
    font-size: 16px;
  }

  body {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    background: ${({ theme }) => theme.colors.background};
    color: ${({ theme }) => theme.colors.text};
    line-height: 1.6;
    font-weight: ${({ theme }) => theme.fontWeight.normal};
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    overflow-x: hidden;
    min-height: 100vh;
    
    /* Add subtle texture overlay */
    &::before {
      content: '';
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: 
        radial-gradient(circle at 20% 50%, rgba(139, 92, 246, 0.1) 0%, transparent 50%),
        radial-gradient(circle at 80% 20%, rgba(99, 102, 241, 0.08) 0%, transparent 50%),
        radial-gradient(circle at 40% 80%, rgba(6, 182, 212, 0.06) 0%, transparent 50%);
      pointer-events: none;
      z-index: -1;
    }
  }

  /* Enhanced heading styles with gradient text effects */
  h1, h2, h3, h4, h5, h6 {
    font-weight: ${({ theme }) => theme.fontWeight.bold};
    line-height: 1.2;
    margin-bottom: ${({ theme }) => theme.spacing.md};
    color: ${({ theme }) => theme.colors.text};
    background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.secondary});
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  h1 {
    font-size: ${({ theme }) => theme.fontSize["5xl"]};
    font-weight: ${({ theme }) => theme.fontWeight.extrabold};
    
    @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
      font-size: ${({ theme }) => theme.fontSize["4xl"]};
    }
  }

  h2 {
    font-size: ${({ theme }) => theme.fontSize["4xl"]};
    font-weight: ${({ theme }) => theme.fontWeight.bold};
    
    @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
      font-size: ${({ theme }) => theme.fontSize["3xl"]};
    }
  }

  h3 {
    font-size: ${({ theme }) => theme.fontSize["3xl"]};
    font-weight: ${({ theme }) => theme.fontWeight.semibold};
    
    @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
      font-size: ${({ theme }) => theme.fontSize["2xl"]};
    }
  }

  h4 {
    font-size: ${({ theme }) => theme.fontSize["2xl"]};
    font-weight: ${({ theme }) => theme.fontWeight.semibold};
  }

  h5 {
    font-size: ${({ theme }) => theme.fontSize.xl};
    font-weight: ${({ theme }) => theme.fontWeight.medium};
  }

  h6 {
    font-size: ${({ theme }) => theme.fontSize.lg};
    font-weight: ${({ theme }) => theme.fontWeight.medium};
  }

  /* Enhanced paragraph and text styles */
  p {
    margin-bottom: ${({ theme }) => theme.spacing.md};
    font-size: ${({ theme }) => theme.fontSize.base};
    line-height: 1.7;
    color: ${({ theme }) => theme.colors.text};
  }

  /* Improved link styles with modern hover effects */
  a {
    text-decoration: none;
    color: ${({ theme }) => theme.colors.primary};
    transition: all ${({ theme }) => theme.transitions.normal};
    position: relative;
    
    &::after {
      content: '';
      position: absolute;
      bottom: -2px;
      left: 0;
      width: 0;
      height: 2px;
      background: linear-gradient(90deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.accent});
      transition: width ${({ theme }) => theme.transitions.normal};
    }
    
    &:hover {
      color: ${({ theme }) => theme.colors.primaryDark};
      transform: translateY(-1px);
      
      &::after {
        width: 100%;
      }
    }
    
    &:focus {
      outline: 2px solid ${({ theme }) => theme.colors.primary};
      outline-offset: 2px;
      border-radius: ${({ theme }) => theme.borderRadius.sm};
    }
  }

  /* Enhanced list styles */
  ul, ol {
    list-style: none;
    padding: 0;
    margin-bottom: ${({ theme }) => theme.spacing.md};
  }

  li {
    margin-bottom: ${({ theme }) => theme.spacing.sm};
    position: relative;
    padding-left: ${({ theme }) => theme.spacing.lg};
    
    &::before {
      content: '•';
      position: absolute;
      left: 0;
      color: ${({ theme }) => theme.colors.primary};
      font-weight: bold;
    }
  }

  /* Modern button base styles */
  button {
    font-family: inherit;
    cursor: pointer;
    border: none;
    background: none;
    transition: all ${({ theme }) => theme.transitions.normal};
    position: relative;
    
    &:focus {
      outline: 2px solid ${({ theme }) => theme.colors.primary};
      outline-offset: 2px;
    }
    
    &:disabled {
      cursor: not-allowed;
      opacity: 0.6;
    }
    
    /* Modern button hover effect */
    &:not(:disabled):hover {
      transform: translateY(-2px);
    }
  }

  /* Enhanced form elements with glass morphism */
  input, textarea, select {
    font-family: inherit;
    font-size: ${({ theme }) => theme.fontSize.base};
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-radius: ${({ theme }) => theme.borderRadius.lg};
    padding: ${({ theme }) => theme.spacing.md} ${({ theme }) => theme.spacing.lg};
    transition: all ${({ theme }) => theme.transitions.normal};
    background: ${({ theme }) => theme.colors.glassBackground};
    backdrop-filter: blur(${({ theme }) => theme.blur.md});
    
    &:focus {
      outline: none;
      border-color: ${({ theme }) => theme.colors.primary};
      box-shadow: 0 0 0 3px ${({ theme }) => theme.colors.primary}20,
                  ${({ theme }) => theme.shadows.glow};
      transform: translateY(-1px);
    }
    
    &::placeholder {
      color: ${({ theme }) => theme.colors.textMuted};
    }
  }

  /* Modern card styles */
  .card {
    background: ${({ theme }) => theme.colors.backgroundCard};
    backdrop-filter: blur(${({ theme }) => theme.blur.lg});
    border: 1px solid ${({ theme }) => theme.colors.glassBorder};
    border-radius: ${({ theme }) => theme.borderRadius["2xl"]};
    padding: ${({ theme }) => theme.spacing["2xl"]};
    box-shadow: ${({ theme }) => theme.shadows.xl};
    transition: all ${({ theme }) => theme.transitions.normal};
    
    &:hover {
      transform: translateY(-4px);
      box-shadow: ${({ theme }) => theme.shadows["2xl"]};
    }
  }

  /* Utility classes for modern design patterns */
  .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 ${({ theme }) => theme.spacing.md};
    
    @media (min-width: ${({ theme }) => theme.breakpoints.sm}) {
      padding: 0 ${({ theme }) => theme.spacing.lg};
    }
    
    @media (min-width: ${({ theme }) => theme.breakpoints.lg}) {
      padding: 0 ${({ theme }) => theme.spacing.xl};
    }
  }

  .glass {
    background: ${({ theme }) => theme.colors.glassBackground};
    backdrop-filter: blur(${({ theme }) => theme.blur.lg});
    border: 1px solid ${({ theme }) => theme.colors.glassBorder};
  }

  .gradient-text {
    background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.accent});
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .text-center {
    text-align: center;
  }

  .text-muted {
    color: ${({ theme }) => theme.colors.textMuted};
  }

  .floating {
    animation: ${({ theme }) => theme.animations.float};
  }

  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  /* Modern keyframe animations */
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @keyframes slideUp {
    from { transform: translateY(100%); }
    to { transform: translateY(0); }
  }

  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
  }

  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-10px); }
  }

  /* Accessibility and reduced motion */
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
    
    html {
      scroll-behavior: auto;
    }
  }

  /* Modern selection styles */
  ::selection {
    background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}30, ${({ theme }) => theme.colors.accent}30);
    color: ${({ theme }) => theme.colors.text};
  }

  /* Enhanced scrollbar styles */
  ::-webkit-scrollbar {
    width: 8px;
  }

  ::-webkit-scrollbar-track {
    background: ${({ theme }) => theme.colors.backgroundAlt};
  }

  ::-webkit-scrollbar-thumb {
    background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.accent});
    border-radius: ${({ theme }) => theme.borderRadius.full};
    
    &:hover {
      background: linear-gradient(135deg, ${({ theme }) => theme.colors.primaryDark}, ${({ theme }) => theme.colors.accent});
    }
  }

  /* Dark mode support */
  @media (prefers-color-scheme: dark) {
    body {
      background: ${({ theme }) => theme.colors.dark.background};
      color: ${({ theme }) => theme.colors.dark.text};
    }
    
    .card {
      background: ${({ theme }) => theme.colors.dark.backgroundCard};
      border-color: ${({ theme }) => theme.colors.dark.glassBorder};
    }
    
    input, textarea, select {
      background: ${({ theme }) => theme.colors.dark.glassBackground};
      border-color: ${({ theme }) => theme.colors.dark.border};
      color: ${({ theme }) => theme.colors.dark.text};
    }
  }
`

export default GlobalStyles