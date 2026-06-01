import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Phone, MessageCircle, Menu, X, Instagram, Mail, MapPin, Facebook, ArrowRight } from 'lucide-react';
type Page = 'inicio' | 'servicos' | 'sobre-nos' | 'urgencia-24h';
const N = '"Nunito", system-ui, sans-serif';

// ─── Logo ─────────────────────────────────────────────────────────────────────

const LOGO_URL = 'https://60eb1807e8.clvaw-cdnwnd.com/65006012455b36ab31f74e59e2813d88/200000038-65c7865c7a/ELECTRONOR%20ROUND%20PNG.png';
const LogoImage: React.FC<{
  size?: number;
}> = ({
  size = 36
}) => {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return <svg width={size} height={size} viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="18" cy="18" r="18" fill="#e8f4fa" />
        <polygon points="20,5 11,20 18,20 16,31 25,16 18,16" fill="#4da6c8" />
      </svg>;
  }
  return <img src={LOGO_URL} alt="Electronor logo" width={size} height={size} style={{
    width: size,
    height: size,
    borderRadius: '50%',
    objectFit: 'cover',
    display: 'block'
  }} onError={() => setFailed(true)} />;
};

// ─── Animation Hooks ──────────────────────────────────────────────────────────

function useFadeIn(delay = 0) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setTimeout(() => setVisible(true), delay);
        observer.disconnect();
      }
    }, {
      threshold: 0.12
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);
  return {
    ref,
    visible
  };
}
const fadeStyle = (visible: boolean): React.CSSProperties => ({
  opacity: visible ? 1 : 0,
  transform: visible ? 'translateY(0)' : 'translateY(24px)',
  transition: 'opacity 0.6s ease-out, transform 0.6s ease-out'
});

// ─── Data ─────────────────────────────────────────────────────────────────────

const navLinks: {
  name: string;
  page: Page;
}[] = [{
  name: 'Início',
  page: 'inicio'
}, {
  name: 'Serviços',
  page: 'servicos'
}, {
  name: 'Sobre Nós',
  page: 'sobre-nos'
}];
const featureCards = [{
  id: 'agendamento',
  title: 'Agendamento Eficiente',
  description: 'Agendamos na sua disponibilidade.'
}, {
  id: 'deslocacoes',
  title: 'Deslocações S.O.S',
  description: 'Atendemos urgências de última hora.'
}, {
  id: 'confianca',
  title: 'Confiança Garantida',
  description: 'Qualidade assegurada em cada trabalho.'
}];
const servicesData = [{
  id: 'avarias-24h',
  title: 'Serviço de Avarias 24H',
  description: 'Assistência imediata para avarias elétricas a qualquer hora do dia ou da noite.'
}, {
  id: 'videoporteiros',
  title: 'Videoporteiros',
  description: 'Instalação e manutenção de sistemas de videoporteiro para maior segurança no acesso.'
}, {
  id: 'exaustores',
  title: 'Exaustores e Termoacumuladores',
  description: 'Montagem e reparação de exaustores e termoacumuladores residenciais e industriais.'
}, {
  id: 'led',
  title: 'Sistemas de Iluminação LED',
  description: 'Instalação de sistemas LED eficientes para reduzir o consumo energético.'
}, {
  id: 'domotica',
  title: 'Domótica',
  description: 'Automatização e controlo inteligente da sua habitação através de soluções modernas.'
}, {
  id: 'reabilitacao',
  title: 'Reabilitação de Instalações Elétricas',
  description: 'Reabilitação e modernização de instalações elétricas em edifícios antigos e novos.'
}, {
  id: 'ited',
  title: 'Instalações ITED',
  description: 'Infraestruturas de telecomunicações em edifícios para serviços de comunicação modernos.'
}, {
  id: 'seguranca',
  title: 'Videovigilância e Segurança',
  description: 'Sistemas de CCTV e segurança para residências e empresas com monitorização contínua.'
}, {
  id: 'motores',
  title: 'Motores e Quadros de Comando',
  description: 'Instalação e manutenção de motores elétricos e quadros de comando industriais.'
}];
const stats = [{
  id: 'anos',
  number: '35',
  label: 'Anos de Experiência'
}, {
  id: 'urgencia',
  number: '24H',
  label: 'Serviço de Urgência'
}, {
  id: 'porto',
  number: 'Porto',
  label: 'Grande Porto e Arredores'
}];
const values = [{
  title: 'Rigor Técnico',
  description: 'Garantimos a máxima precisão em cada intervenção.'
}, {
  title: 'Inovação',
  description: 'Utilizamos as tecnologias mais recentes do mercado.'
}, {
  title: 'Rapidez',
  description: 'Respostas rápidas e eficientes para todas as situações.'
}];
const whyItems = [{
  title: 'Experiência Comprovada',
  body: 'Mais de 35 anos de projetos bem-sucedidos.'
}, {
  title: 'Atendimento Local',
  body: 'Conhecemos o Porto como ninguém.'
}, {
  title: 'Qualidade Superior',
  body: 'Trabalhamos apenas com os melhores materiais.'
}];

// ─── Inline SVG Brand Logos ───────────────────────────────────────────────────

const EfapelLogo: React.FC = () => <svg width="auto" height="40" viewBox="0 0 156 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Efapel">
    <rect x="0" y="4" width="32" height="32" rx="2" fill="#1A3B8F" />
    <rect x="7" y="9" width="18" height="5" fill="#FFFFFF" />
    <rect x="7" y="17.5" width="13" height="4" fill="#FFFFFF" />
    <rect x="7" y="26" width="18" height="5" fill="#FFFFFF" />
    <rect x="7" y="9" width="5" height="22" fill="#FFFFFF" />
    <text x="40" y="27" fontFamily="Arial, Helvetica, sans-serif" fontWeight="700" fontSize="17" fill="#1A3B8F" letterSpacing="0.8">EFAPEL</text>
  </svg>;
const FlukeLogo: React.FC = () => <svg width="auto" height="40" viewBox="0 0 112 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Fluke">
    <rect x="0" y="0" width="112" height="40" rx="3" fill="#F5A623" />
    <text x="56" y="27" fontFamily="Arial Black, Impact, sans-serif" fontWeight="900" fontSize="20" fill="#FFFFFF" textAnchor="middle" letterSpacing="1">FLUKE</text>
    <text x="105" y="15" fontFamily="Arial, sans-serif" fontWeight="400" fontSize="9" fill="#FFFFFF" textAnchor="middle">®</text>
  </svg>;
const HagerLogo: React.FC = () => <svg width="auto" height="40" viewBox="0 0 112 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Hager">
    <text x="8" y="28" fontFamily="Arial Rounded MT Bold, Arial, Helvetica, sans-serif" fontWeight="700" fontSize="23" fill="#00A3C8" letterSpacing="-0.3">:hager</text>
  </svg>;
const HiltiLogo: React.FC = () => <svg width="auto" height="40" viewBox="0 0 100 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Hilti">
    <rect x="0" y="0" width="100" height="40" rx="3" fill="#D40000" />
    <text x="50" y="27" fontFamily="Arial Black, Impact, sans-serif" fontWeight="900" fontSize="20" fill="#FFFFFF" textAnchor="middle" letterSpacing="2">HILTI</text>
  </svg>;
const LegrandLogo: React.FC = () => <img width="auto" height="40" aria-label="Legrand" style={{
  opacity: "1",
  background: "",
  backgroundColor: "",
  backgroundImage: "url(https://storage.googleapis.com/storage.magicpath.ai/user/344836251066699776/assets/5883ad3f-9b4e-43a2-95c1-dab421bca523.png)",
  backgroundSize: "",
  backgroundPosition: "",
  backgroundRepeat: "",
  display: "",
  objectFit: "cover",
  objectPosition: "50% 50%"
}} src="https://storage.googleapis.com/storage.magicpath.ai/user/344836251066699776/assets/cbb11522-4768-4400-b81b-489d9f5f4992.png" />;
const svgBrandLogos: {
  id: string;
  label: string;
  logo: React.ReactNode;
}[] = [{
  id: 'efapel',
  label: 'Efapel',
  logo: <EfapelLogo />
}, {
  id: 'fluke',
  label: 'Fluke',
  logo: <FlukeLogo />
}, {
  id: 'hager',
  label: 'Hager',
  logo: <HagerLogo />
}, {
  id: 'hilti',
  label: 'Hilti',
  logo: <HiltiLogo />
}, {
  id: 'legrand',
  label: 'Legrand',
  logo: <LegrandLogo />
}];

// ─── Shared Sub-components ───────────────────────────────────────────────────

interface NavBarProps {
  activePage: Page;
  navigate: (page: Page) => void;
}
const NavBar: React.FC<NavBarProps> = ({
  activePage,
  navigate
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const handleNav = (page: Page) => {
    navigate(page);
    setIsMobileMenuOpen(false);
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };
  return <nav style={{
    height: '64px',
    backgroundColor: '#f7f5f2',
    fontFamily: N
  }} className="fixed top-0 left-0 right-0 z-50 shadow-[0_1px_0_#e8e4df]">
      <div className="max-w-[1160px] mx-auto px-6 h-full flex items-center justify-between">
        <button onClick={() => handleNav('inicio')} className="flex items-center gap-2.5 shrink-0 border-none bg-transparent cursor-pointer">
          <LogoImage size={36} />
          <span className="hidden sm:block" style={{
          fontWeight: 700,
          fontSize: '18px',
          color: '#1a1a1a',
          letterSpacing: '-0.01em'
        }}>
            Electronor
          </span>
        </button>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(link => <button key={link.page} onClick={() => handleNav(link.page)} style={{
          fontWeight: activePage === link.page ? 700 : 500,
          fontSize: '14px',
          color: activePage === link.page ? '#1a1a1a' : '#5a5a5a',
          textDecoration: activePage === link.page ? 'underline' : 'none',
          textUnderlineOffset: '4px',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          transition: 'color 0.2s',
          padding: 0,
          fontFamily: N
        }}>
              {link.name}
            </button>)}
          <button onClick={() => handleNav('urgencia-24h')} style={{
          fontWeight: 700,
          fontSize: '14px',
          color: '#ffffff',
          backgroundColor: activePage === 'urgencia-24h' ? '#3d96b8' : '#4da6c8',
          borderRadius: '50px',
          padding: '8px 20px',
          border: 'none',
          cursor: 'pointer',
          transition: 'background-color 0.2s',
          fontFamily: N
        }}>
            Urgência 24H
          </button>
        </div>

        <button className="md:hidden p-2" style={{
        color: '#1a1a1a',
        background: 'none',
        border: 'none',
        cursor: 'pointer'
      }} onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} aria-label="Toggle menu">
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isMobileMenuOpen && <div style={{
      backgroundColor: '#f7f5f2',
      borderTop: '1px solid #e8e4df'
    }} className="md:hidden py-6 px-6 shadow-sm">
          <div className="flex flex-col gap-4">
            {navLinks.map(link => <button key={link.page} onClick={() => handleNav(link.page)} style={{
          fontWeight: activePage === link.page ? 700 : 500,
          fontSize: '15px',
          color: activePage === link.page ? '#1a1a1a' : '#5a5a5a',
          textAlign: 'left',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          textDecoration: activePage === link.page ? 'underline' : 'none',
          textUnderlineOffset: '4px',
          fontFamily: N,
          padding: 0
        }}>
                {link.name}
              </button>)}
            <button onClick={() => handleNav('urgencia-24h')} style={{
          fontWeight: 700,
          fontSize: '15px',
          color: '#ffffff',
          backgroundColor: '#4da6c8',
          borderRadius: '50px',
          padding: '11px 24px',
          border: 'none',
          cursor: 'pointer',
          textAlign: 'center',
          fontFamily: N
        }}>
              Urgência 24H
            </button>
          </div>
        </div>}
    </nav>;
};
const FooterShared: React.FC<{
  navigate: (page: Page) => void;
}> = ({
  navigate
}) => {
  const currentYear = new Date().getFullYear();
  const handleNav = (page: Page) => {
    navigate(page);
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };
  return <footer style={{
    backgroundColor: '#f7f5f2',
    borderTop: '1px solid #e8e4df',
    fontFamily: N
  }} className="pt-16 pb-8">
      <div className="max-w-[1160px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <button onClick={() => handleNav('inicio')} className="flex items-center gap-2.5 mb-5 border-none bg-transparent cursor-pointer">
              <LogoImage size={32} />
              <span style={{
              fontWeight: 700,
              fontSize: '16px',
              color: '#1a1a1a'
            }}>Electronor</span>
            </button>
            <p style={{
            fontSize: '14px',
            lineHeight: 1.75,
            color: '#5a5a5a',
            fontWeight: 400
          }} className="mb-5">
              Especialistas em serviços elétricos com 35 anos de experiência no Grande Porto.
            </p>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/electronorpt/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" style={{
              color: '#5a5a5a',
              transition: 'color 0.2s'
            }} className="hover:text-[#4da6c8]">
                <Instagram size={20} />
              </a>
              <a href="#" aria-label="Facebook" style={{
              color: '#5a5a5a',
              transition: 'color 0.2s'
            }} className="hover:text-[#4da6c8]">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 style={{
            fontWeight: 700,
            fontSize: '14px',
            color: '#1a1a1a',
            marginBottom: '20px',
            textTransform: 'uppercase',
            letterSpacing: '0.06em'
          }}>
              Explorar
            </h4>
            <ul className="flex flex-col gap-3" style={{
            listStyle: 'none',
            margin: 0,
            padding: 0
          }}>
              <li>
                <button onClick={() => handleNav('inicio')} style={{
                fontSize: '14px',
                color: '#5a5a5a',
                fontWeight: 400,
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: 0,
                fontFamily: N
              }} className="hover:text-[#1a1a1a] transition-colors">
                  Início
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('servicos')} style={{
                fontSize: '14px',
                color: '#5a5a5a',
                fontWeight: 400,
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: 0,
                fontFamily: N
              }} className="hover:text-[#1a1a1a] transition-colors">
                  Serviços
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('sobre-nos')} style={{
                fontSize: '14px',
                color: '#5a5a5a',
                fontWeight: 400,
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: 0,
                fontFamily: N
              }} className="hover:text-[#1a1a1a] transition-colors">
                  Sobre Nós
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('urgencia-24h')} style={{
                fontSize: '14px',
                color: '#4da6c8',
                fontWeight: 600,
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: 0,
                fontFamily: N
              }} className="hover:text-[#3d96b8] transition-colors">
                  Urgência 24H
                </button>
              </li>
            </ul>
          </div>

          <div className="col-span-1 md:col-span-2">
            <h4 style={{
            fontWeight: 700,
            fontSize: '14px',
            color: '#1a1a1a',
            marginBottom: '20px',
            textTransform: 'uppercase',
            letterSpacing: '0.06em'
          }}>
              Contactos
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="flex items-start gap-3">
                <Phone size={16} style={{
                color: '#4da6c8',
                marginTop: '3px',
                flexShrink: 0
              }} />
                <div>
                  <p style={{
                  fontSize: '13px',
                  color: '#1a1a1a',
                  fontWeight: 600,
                  marginBottom: '2px'
                }}>Telefone</p>
                  <a href="tel:+351922001920" style={{
                  fontSize: '14px',
                  color: '#5a5a5a',
                  fontWeight: 400,
                  textDecoration: 'none'
                }}>922 001 920</a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail size={16} style={{
                color: '#4da6c8',
                marginTop: '3px',
                flexShrink: 0
              }} />
                <div>
                  <p style={{
                  fontSize: '13px',
                  color: '#1a1a1a',
                  fontWeight: 600,
                  marginBottom: '2px'
                }}>Email</p>
                  <a href="mailto:geral@electronor.pt" style={{
                  fontSize: '14px',
                  color: '#5a5a5a',
                  fontWeight: 400,
                  textDecoration: 'none'
                }}>geral@electronor.pt</a>
                </div>
              </div>
              <div className="flex items-start gap-3 sm:col-span-2">
                <MapPin size={16} style={{
                color: '#4da6c8',
                marginTop: '3px',
                flexShrink: 0
              }} />
                <div>
                  <p style={{
                  fontSize: '13px',
                  color: '#1a1a1a',
                  fontWeight: 600,
                  marginBottom: '2px'
                }}>Localização</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=Rua+Sarmento+de+Beires+280+Porto" target="_blank" rel="noopener noreferrer" style={{
                  fontSize: '14px',
                  color: '#1a9fd4',
                  fontWeight: 400,
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px'
                }}>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style={{
                    flexShrink: 0,
                    marginTop: '1px'
                  }}>
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z" fill="#1a9fd4" />
                    </svg>
                    <span>Rua Sarmento de Beires, 280, 4050-426 Porto</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div style={{
        borderTop: '1px solid #e8e4df',
        paddingTop: '24px'
      }} className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p style={{
          fontSize: '13px',
          color: '#5a5a5a',
          fontWeight: 400
        }}>
            © {currentYear} Electronor — Serviços Elétricos. Todos os direitos reservados.
          </p>
          <div className="flex gap-6">
            <a href="#" style={{
            fontSize: '13px',
            color: '#5a5a5a',
            fontWeight: 400,
            textDecoration: 'none',
            transition: 'color 0.2s'
          }} className="hover:text-[#1a1a1a]">Privacidade</a>
            <a href="#" style={{
            fontSize: '13px',
            color: '#5a5a5a',
            fontWeight: 400,
            textDecoration: 'none',
            transition: 'color 0.2s'
          }} className="hover:text-[#1a1a1a]">Termos e Condições</a>
          </div>
        </div>
      </div>
    </footer>;
};

// ─── Contact Band ─────────────────────────────────────────────────────────────

const ContactBand: React.FC = () => {
  const {
    ref,
    visible
  } = useFadeIn(0);
  return <section style={{
    backgroundColor: '#f7f5f2',
    paddingTop: '72px',
    paddingBottom: '72px'
  }}>
      <div className="max-w-[1160px] mx-auto px-6">
        <div ref={ref} style={{
        ...fadeStyle(visible),
        backgroundColor: '#ffffff',
        borderRadius: '20px',
        padding: '56px'
      }} className="flex flex-col md:flex-row items-start md:items-center justify-between gap-10">
          <div style={{
          maxWidth: '480px'
        }}>
            <h2 style={{
            fontFamily: N,
            fontWeight: 700,
            fontSize: '28px',
            color: '#1a1a1a',
            lineHeight: 1.3,
            marginBottom: '14px'
          }}>
              Precisa de um serviço elétrico?
            </h2>
            <p style={{
            fontFamily: N,
            fontWeight: 400,
            fontSize: '15px',
            color: '#5a5a5a',
            lineHeight: 1.8
          }}>
              Estamos prontos para ajudar com qualquer intervenção, desde reparações urgentes a novos projetos.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto flex-shrink-0">
            <a href="https://wa.me/351922001920" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2" style={{
            backgroundColor: '#25D366',
            color: '#ffffff',
            borderRadius: '50px',
            padding: '13px 26px',
            fontFamily: N,
            fontWeight: 700,
            fontSize: '14px',
            textDecoration: 'none',
            whiteSpace: 'nowrap'
          }}>
              <MessageCircle size={17} />
              <span>WhatsApp</span>
            </a>
            <a href="mailto:geral@electronor.pt" className="flex items-center justify-center gap-2" style={{
            backgroundColor: '#4da6c8',
            color: '#ffffff',
            borderRadius: '50px',
            padding: '13px 26px',
            fontFamily: N,
            fontWeight: 700,
            fontSize: '14px',
            textDecoration: 'none',
            whiteSpace: 'nowrap'
          }}>
              <Mail size={17} />
              <span>Enviar Email</span>
            </a>
          </div>
        </div>
      </div>
    </section>;
};

// ─── Page: Início ─────────────────────────────────────────────────────────────

interface PageProps {
  navigate: (page: Page) => void;
}
const PageInicio: React.FC<PageProps> = ({
  navigate
}) => {
  const [heroContentVisible, setHeroContentVisible] = useState(false);
  const featureRef = useRef<HTMLDivElement | null>(null);
  const [featureVisible, setFeatureVisible] = useState(false);
  const splitRef = useRef<HTMLDivElement | null>(null);
  const [splitVisible, setSplitVisible] = useState(false);
  const brandRef = useRef<HTMLDivElement | null>(null);
  const [brandVisible, setBrandVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setHeroContentVisible(true), 120);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => {
    const el = featureRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setFeatureVisible(true);
        obs.disconnect();
      }
    }, {
      threshold: 0.1
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  useEffect(() => {
    const el = splitRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setSplitVisible(true);
        obs.disconnect();
      }
    }, {
      threshold: 0.1
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  useEffect(() => {
    const el = brandRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setBrandVisible(true);
        obs.disconnect();
      }
    }, {
      threshold: 0.1
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  const handleSaberMais = () => {
    navigate('sobre-nos');
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };
  return <div style={{
    minHeight: '100vh',
    backgroundColor: '#f7f5f2',
    fontFamily: N
  }} className="flex flex-col w-full">
      <NavBar activePage="inicio" navigate={navigate} />

      <main className="flex-1 w-full flex flex-col">

        {/* ── HERO ── */}
        <section style={{
        position: 'relative',
        height: '100vh',
        minHeight: '600px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden'
      }}>
          <img src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=1600&q=80" alt="Professional electrician at work" style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center',
          zIndex: 0
        }} />
          <div style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: 'rgba(0,0,0,0.38)',
          zIndex: 1
        }} />
          <div style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          padding: '0 24px',
          maxWidth: '800px',
          width: '100%',
          opacity: heroContentVisible ? 1 : 0,
          transform: heroContentVisible ? 'translateY(0)' : 'translateY(28px)',
          transition: 'opacity 0.75s ease-out, transform 0.75s ease-out'
        }}>
            <h1 style={{
            fontFamily: N,
            fontWeight: 700,
            fontSize: 'clamp(32px, 5vw, 52px)',
            color: '#ffffff',
            lineHeight: 1.2,
            maxWidth: '700px',
            marginBottom: '18px',
            letterSpacing: '-0.01em'
          }}>
              Eletricistas no Grande Porto, disponíveis 24H.
            </h1>
            <p style={{
            fontFamily: N,
            fontWeight: 400,
            fontSize: '16px',
            color: 'rgba(255,255,255,0.85)',
            marginBottom: '36px',
            lineHeight: 1.5
          }}>
              35 anos de experiência. Resposta imediata.
            </p>
            <div style={{
            display: 'flex',
            flexDirection: 'row',
            flexWrap: 'wrap',
            gap: '14px',
            justifyContent: 'center'
          }}>
              <a href="tel:+351922001920" style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: '#4da6c8',
              color: '#ffffff',
              borderRadius: '50px',
              padding: '14px 28px',
              fontFamily: N,
              fontWeight: 600,
              fontSize: '15px',
              textDecoration: 'none',
              whiteSpace: 'nowrap',
              border: 'none',
              transition: 'background-color 0.2s'
            }} onMouseEnter={e => {
              e.currentTarget.style.backgroundColor = '#3d96b8';
            }} onMouseLeave={e => {
              e.currentTarget.style.backgroundColor = '#4da6c8';
            }}>
                <Phone size={18} />
                <span>(+351) 922 001 920</span>
              </a>
              <a href="https://wa.me/+351922001920" target="_blank" rel="noopener noreferrer" style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: 'transparent',
              color: '#ffffff',
              borderRadius: '50px',
              padding: '13px 28px',
              fontFamily: N,
              fontWeight: 600,
              fontSize: '15px',
              textDecoration: 'none',
              whiteSpace: 'nowrap',
              border: '1.5px solid #ffffff',
              transition: 'background-color 0.2s'
            }} onMouseEnter={e => {
              e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.12)';
            }} onMouseLeave={e => {
              e.currentTarget.style.backgroundColor = 'transparent';
            }}>
                <span>Pedir Orçamento (WhatsApp)</span>
              </a>
            </div>
          </div>
        </section>

        {/* ── FEATURE CARDS ── */}
        <section style={{
        backgroundColor: '#ffffff',
        padding: '64px 0'
      }}>
          <div className="max-w-[1160px] mx-auto px-6">
            <div ref={featureRef} className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {featureCards.map((card, idx) => <div key={card.id} style={{
              ...fadeStyle(featureVisible),
              transitionDelay: featureVisible ? `${idx * 100}ms` : '0ms',
              backgroundColor: '#ffffff',
              border: '1px solid #e8e4df',
              borderLeft: '3px solid #4da6c8',
              borderRadius: '16px',
              padding: '28px',
              transition: 'opacity 0.6s ease-out, transform 0.6s ease-out'
            }}>
                  <h3 style={{
                fontFamily: N,
                fontWeight: 600,
                fontSize: '16px',
                color: '#1a1a1a',
                marginBottom: '10px'
              }}>{card.title}</h3>
                  <p style={{
                fontFamily: N,
                fontWeight: 400,
                fontSize: '14px',
                color: '#5a5a5a',
                lineHeight: 1.75,
                margin: 0
              }}>{card.description}</p>
                </div>)}
            </div>
          </div>
        </section>

        {/* ── SPLIT SECTION (desktop) ── */}
        <section ref={splitRef} style={{
        width: '100%',
        display: 'flex',
        flexDirection: 'row',
        height: '480px',
        overflow: 'hidden',
        ...fadeStyle(splitVisible)
      }} className="flex-col md:flex-row">
          <div style={{
          flex: '0 0 50%',
          overflow: 'hidden',
          height: '480px'
        }} className="hidden md:block">
            <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80" alt="Electrical panel technician" style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
            display: 'block'
          }} />
          </div>
          <div style={{
          flex: '0 0 50%',
          backgroundColor: '#f7f5f2',
          padding: '60px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center'
        }} className="w-full md:w-auto">
            <h2 style={{
            fontFamily: N,
            fontWeight: 700,
            fontSize: '28px',
            color: '#1a1a1a',
            lineHeight: 1.3,
            marginBottom: '20px'
          }}>
              Rigor técnico em cada intervenção.
            </h2>
            <p style={{
            fontFamily: N,
            fontWeight: 400,
            fontSize: '15px',
            color: '#5a5a5a',
            lineHeight: 1.8,
            marginBottom: '28px'
          }}>
              Sediados na zona do Porto, asseguramos um resultado eficiente tanto para o cliente doméstico como empresarial. Com inovação e rigor técnico mantemos sempre um alto padrão de qualidade.
            </p>
            <button onClick={handleSaberMais} style={{
            background: 'none',
            border: 'none',
            padding: 0,
            cursor: 'pointer',
            fontFamily: N,
            fontWeight: 600,
            fontSize: '14px',
            color: '#4da6c8',
            textAlign: 'left',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '4px',
            transition: 'color 0.2s'
          }} onMouseEnter={e => {
            e.currentTarget.style.color = '#3d96b8';
          }} onMouseLeave={e => {
            e.currentTarget.style.color = '#4da6c8';
          }}>
              <span>Saber mais →</span>
            </button>
          </div>
        </section>

        {/* Mobile split */}
        <section className="md:hidden" style={{
        backgroundColor: '#f7f5f2'
      }}>
          <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80" alt="Electrical panel technician" style={{
          width: '100%',
          height: '260px',
          objectFit: 'cover',
          objectPosition: 'center',
          display: 'block'
        }} />
          <div style={{
          padding: '40px 24px'
        }}>
            <h2 style={{
            fontFamily: N,
            fontWeight: 700,
            fontSize: '24px',
            color: '#1a1a1a',
            lineHeight: 1.3,
            marginBottom: '16px'
          }}>
              Rigor técnico em cada intervenção.
            </h2>
            <p style={{
            fontFamily: N,
            fontWeight: 400,
            fontSize: '15px',
            color: '#5a5a5a',
            lineHeight: 1.8,
            marginBottom: '20px'
          }}>
              Sediados na zona do Porto, asseguramos um resultado eficiente tanto para o cliente doméstico como empresarial. Com inovação e rigor técnico mantemos sempre um alto padrão de qualidade.
            </p>
            <button onClick={handleSaberMais} style={{
            background: 'none',
            border: 'none',
            padding: 0,
            cursor: 'pointer',
            fontFamily: N,
            fontWeight: 600,
            fontSize: '14px',
            color: '#4da6c8',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '4px'
          }}>
              <span>Saber mais →</span>
            </button>
          </div>
        </section>

        {/* ── BRAND STRIP ── */}
        <section style={{
        backgroundColor: '#f7f5f2',
        padding: '72px 0'
      }}>
          <div className="max-w-[1160px] mx-auto px-6">
            <div ref={brandRef} style={fadeStyle(brandVisible)}>
              <h2 style={{
              fontFamily: N,
              fontWeight: 600,
              fontSize: '28px',
              color: '#1a1a1a',
              marginBottom: '36px',
              textAlign: 'center'
            }}>
                Trabalhamos com as melhores marcas do mercado
              </h2>
              <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '24px'
            }}>
                {svgBrandLogos.map(brand => <div key={brand.id} aria-label={brand.label} style={{
                borderRadius: '12px',
                padding: '16px 24px',
                border: '1px solid #e8e4df',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                opacity: "",
                background: "",
                backgroundColor: "",
                backgroundImage: "",
                backgroundSize: "",
                backgroundPosition: "",
                backgroundRepeat: ""
              }}>
                    {brand.logo}
                  </div>)}
              </div>
            </div>
          </div>
        </section>

      </main>

      <FooterShared navigate={navigate} />
    </div>;
};

// ─── Page: Serviços ──────────────────────────────────────────────────────────

const PageServicos: React.FC<PageProps> = ({
  navigate
}) => {
  const heroRef = useRef<HTMLDivElement | null>(null);
  const [heroVisible, setHeroVisible] = useState(false);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const [gridVisible, setGridVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setHeroVisible(true), 80);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setGridVisible(true);
        obs.disconnect();
      }
    }, {
      threshold: 0.05
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return <div className="min-h-screen" style={{
    backgroundColor: '#f7f5f2',
    fontFamily: N
  }}>
      <NavBar activePage="servicos" navigate={navigate} />

      <main style={{
      paddingTop: '64px'
    }}>
        <section style={{
        backgroundColor: '#f7f5f2',
        paddingTop: '72px',
        paddingBottom: '64px'
      }}>
          <div className="max-w-[1160px] mx-auto px-6">
            <div className="max-w-2xl" ref={heroRef} style={fadeStyle(heroVisible)}>
              <h1 style={{
              fontFamily: N,
              fontWeight: 700,
              fontSize: 'clamp(32px, 5vw, 42px)',
              color: '#1a1a1a',
              lineHeight: 1.2,
              marginBottom: '16px',
              letterSpacing: '-0.02em'
            }}>
                Serviços
              </h1>
              <p style={{
              fontFamily: N,
              fontWeight: 400,
              fontSize: '15px',
              color: '#5a5a5a',
              lineHeight: 1.75
            }}>
                Soluções elétricas residenciais e empresariais com rigor técnico e rapidez de resposta.
              </p>
            </div>
          </div>
        </section>

        <section style={{
        backgroundColor: '#f7f5f2',
        paddingBottom: '80px'
      }}>
          <div className="max-w-[1160px] mx-auto px-6">
            <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {servicesData.map((service, idx) => <div key={service.id} className="flex flex-col h-full hover:shadow-md transition-shadow duration-300" style={{
              ...fadeStyle(gridVisible),
              transitionDelay: gridVisible ? `${idx * 100}ms` : '0ms',
              backgroundColor: '#ffffff',
              borderRadius: '16px',
              border: '1px solid #e8e4df',
              padding: '28px',
              fontFamily: N
            }}>
                  <h3 style={{
                fontWeight: 600,
                fontSize: '16px',
                color: '#1a1a1a',
                marginBottom: '10px',
                lineHeight: 1.4
              }}>{service.title}</h3>
                  <p style={{
                fontWeight: 400,
                fontSize: '15px',
                color: '#5a5a5a',
                lineHeight: 1.75
              }}>{service.description}</p>
                </div>)}
            </div>
          </div>
        </section>

        <ContactBand />
      </main>

      <FooterShared navigate={navigate} />
    </div>;
};

// ─── Page: Sobre Nós ─────────────────────────────────────────────────────────

const PageSobreNos: React.FC<PageProps> = ({
  navigate
}) => {
  const heroRef = useRef<HTMLDivElement | null>(null);
  const [heroVisible, setHeroVisible] = useState(false);
  const descRef = useRef<HTMLDivElement | null>(null);
  const [descVisible, setDescVisible] = useState(false);
  const statsRef = useRef<HTMLDivElement | null>(null);
  const [statsVisible, setStatsVisible] = useState(false);
  const igRef = useRef<HTMLDivElement | null>(null);
  const [igVisible, setIgVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setHeroVisible(true), 80);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => {
    const sections: [React.MutableRefObject<HTMLDivElement | null>, React.Dispatch<React.SetStateAction<boolean>>][] = [[descRef, setDescVisible], [statsRef, setStatsVisible], [igRef, setIgVisible]];
    const observers = sections.map(([ref, setter]) => {
      const el = ref.current;
      if (!el) return null;
      const obs = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          setter(true);
          obs.disconnect();
        }
      }, {
        threshold: 0.1
      });
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach(obs => obs && obs.disconnect());
  }, []);
  return <div style={{
    minHeight: '100vh',
    backgroundColor: '#f7f5f2',
    fontFamily: N,
    color: '#1a1a1a'
  }}>
      <NavBar activePage="sobre-nos" navigate={navigate} />

      <main style={{
      paddingTop: '64px'
    }}>
        <section style={{
        backgroundColor: '#f7f5f2',
        paddingTop: '80px',
        paddingBottom: '80px'
      }}>
          <div className="max-w-[1160px] mx-auto px-6">
            <div ref={heroRef} style={fadeStyle(heroVisible)}>
              <h1 style={{
              fontFamily: N,
              fontWeight: 700,
              fontSize: '42px',
              color: '#1a1a1a',
              lineHeight: 1.15,
              marginBottom: '20px'
            }}>
                Sobre Nós
              </h1>
              <p style={{
              fontFamily: N,
              fontWeight: 400,
              fontSize: '17px',
              color: '#5a5a5a',
              lineHeight: 1.8,
              maxWidth: '560px'
            }}>
                Três décadas de excelência no setor elétrico, servindo com dedicação toda a região do Porto.
              </p>
            </div>
          </div>
        </section>

        <section style={{
        backgroundColor: '#ffffff',
        paddingTop: '72px',
        paddingBottom: '72px'
      }}>
          <div className="max-w-[1160px] mx-auto px-6">
            <div ref={descRef} style={fadeStyle(descVisible)} className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-7">
                <h2 style={{
                fontFamily: N,
                fontWeight: 700,
                fontSize: '30px',
                color: '#1a1a1a',
                marginBottom: '28px',
                lineHeight: 1.25
              }}>Quem somos</h2>
                <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '18px'
              }}>
                  <p style={{
                  fontFamily: N,
                  fontWeight: 400,
                  fontSize: '15px',
                  color: '#5a5a5a',
                  lineHeight: 1.8
                }}>
                    Sediados na zona do Porto com serviço de urgência 24H, asseguramos resultados eficientes tanto para clientes domésticos como empresariais. Ao longo dos últimos 35 anos, consolidamos a nossa posição como referência no mercado elétrico nacional.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-8" style={{
                marginTop: '48px'
              }}>
                  {values.map(item => <div key={item.title}>
                      <h4 style={{
                    fontFamily: N,
                    fontWeight: 700,
                    fontSize: '15px',
                    color: '#1a1a1a',
                    marginBottom: '8px'
                  }}>{item.title}</h4>
                      <p style={{
                    fontFamily: N,
                    fontWeight: 400,
                    fontSize: '15px',
                    color: '#5a5a5a',
                    lineHeight: 1.8
                  }}>{item.description}</p>
                    </div>)}
                </div>
              </div>

              <div className="lg:col-span-5">
                <div style={{
                backgroundColor: '#f7f5f2',
                borderRadius: '16px',
                padding: '36px'
              }}>
                  <h3 style={{
                  fontFamily: N,
                  fontWeight: 700,
                  fontSize: '18px',
                  color: '#1a1a1a',
                  marginBottom: '28px'
                }}>Porquê a Electronor?</h3>
                  <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '20px'
                }}>
                    {whyItems.map(item => <div key={item.title}>
                        <p style={{
                      fontFamily: N,
                      fontWeight: 700,
                      fontSize: '15px',
                      color: '#1a1a1a',
                      marginBottom: '4px'
                    }}>{item.title}</p>
                        <p style={{
                      fontFamily: N,
                      fontWeight: 400,
                      fontSize: '15px',
                      color: '#5a5a5a',
                      lineHeight: 1.8
                    }}>{item.body}</p>
                      </div>)}
                  </div>
                  <button onClick={() => {
                  navigate('servicos');
                  window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                  });
                }} className="flex items-center justify-center gap-2" style={{
                  marginTop: '32px',
                  width: '100%',
                  backgroundColor: '#4da6c8',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '50px',
                  padding: '13px 24px',
                  fontFamily: N,
                  fontWeight: 700,
                  fontSize: '14px',
                  cursor: 'pointer',
                  transition: 'opacity 0.2s'
                }} onMouseEnter={e => {
                  e.currentTarget.style.opacity = '0.88';
                }} onMouseLeave={e => {
                  e.currentTarget.style.opacity = '1';
                }}>
                    <span>Conheça os Nossos Serviços</span>
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section style={{
        backgroundColor: '#f7f5f2',
        paddingTop: '72px',
        paddingBottom: '72px'
      }}>
          <div className="max-w-[1160px] mx-auto px-6">
            <div ref={statsRef} className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0">
              {stats.map((stat, idx) => <div key={stat.id} style={{
              ...fadeStyle(statsVisible),
              transitionDelay: statsVisible ? `${idx * 100}ms` : '0ms',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              padding: '24px 32px'
            }}>
                  <span style={{
                fontFamily: N,
                fontWeight: 700,
                fontSize: '48px',
                color: '#4da6c8',
                lineHeight: 1,
                marginBottom: '12px'
              }}>{stat.number}</span>
                  <span style={{
                fontFamily: N,
                fontWeight: 400,
                fontSize: '15px',
                color: '#5a5a5a'
              }}>{stat.label}</span>
                </div>)}
            </div>
          </div>
        </section>

        <section style={{
        backgroundColor: '#ffffff',
        paddingTop: '72px',
        paddingBottom: '72px'
      }}>
          <div className="max-w-[1160px] mx-auto px-6">
            <div ref={igRef} style={{
            ...fadeStyle(igVisible),
            maxWidth: '680px'
          }}>
              <h2 style={{
              fontFamily: N,
              fontWeight: 700,
              fontSize: '28px',
              color: '#1a1a1a',
              lineHeight: 1.3,
              marginBottom: '20px'
            }}>
                Siga-nos no Instagram e Fale Connosco no WhatsApp!
              </h2>
              <p style={{
              fontFamily: N,
              fontWeight: 400,
              fontSize: '15px',
              color: '#5a5a5a',
              lineHeight: 1.8,
              marginBottom: '36px'
            }}>
                Acompanhe o nosso Instagram e veja de perto a qualidade do nosso trabalho. Para um contacto rápido, estamos disponíveis via WhatsApp para orçamentos e assistência.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="https://www.instagram.com/electronorpt/" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2" style={{
                backgroundColor: '#4da6c8',
                color: '#ffffff',
                borderRadius: '50px',
                padding: '12px 26px',
                fontFamily: N,
                fontWeight: 700,
                fontSize: '14px',
                textDecoration: 'none',
                transition: 'opacity 0.2s'
              }} onMouseEnter={e => {
                e.currentTarget.style.opacity = '0.88';
              }} onMouseLeave={e => {
                e.currentTarget.style.opacity = '1';
              }}>
                  <Instagram size={17} />
                  <span>Instagram @electronorpt</span>
                </a>
                <a href="https://wa.me/+351922001920" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2" style={{
                backgroundColor: '#25D366',
                color: '#ffffff',
                borderRadius: '50px',
                padding: '12px 26px',
                fontFamily: N,
                fontWeight: 700,
                fontSize: '14px',
                textDecoration: 'none',
                transition: 'opacity 0.2s'
              }} onMouseEnter={e => {
                e.currentTarget.style.opacity = '0.88';
              }} onMouseLeave={e => {
                e.currentTarget.style.opacity = '1';
              }}>
                  <MessageCircle size={17} />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        <ContactBand />
      </main>

      <FooterShared navigate={navigate} />
    </div>;
};

// ─── Page: Urgência 24H ──────────────────────────────────────────────────────

const PageUrgencia: React.FC<PageProps> = ({
  navigate
}) => {
  const heroRef = useRef<HTMLDivElement | null>(null);
  const [heroVisible, setHeroVisible] = useState(false);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const [contentVisible, setContentVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setHeroVisible(true), 80);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setContentVisible(true);
        obs.disconnect();
      }
    }, {
      threshold: 0.1
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return <div style={{
    minHeight: '100vh',
    backgroundColor: '#f7f5f2',
    display: 'flex',
    flexDirection: 'column',
    fontFamily: N
  }}>
      <NavBar activePage="urgencia-24h" navigate={navigate} />

      <main style={{
      flexGrow: 1,
      paddingTop: '64px'
    }}>
        <section style={{
        backgroundColor: '#a8d4e6',
        paddingTop: '80px',
        paddingBottom: '80px'
      }}>
          <div style={{
          maxWidth: '1160px',
          margin: '0 auto',
          padding: '0 24px'
        }}>
            <div ref={heroRef} style={fadeStyle(heroVisible)}>
              <h1 style={{
              fontFamily: N,
              fontWeight: 700,
              fontSize: 'clamp(32px, 5vw, 48px)',
              color: '#ffffff',
              margin: 0,
              lineHeight: 1.15
            }}>
                Precisa de um eletricista agora?
              </h1>
            </div>
          </div>
        </section>

        <section style={{
        backgroundColor: '#f7f5f2',
        paddingTop: '80px',
        paddingBottom: '80px'
      }}>
          <div style={{
          maxWidth: '640px',
          marginLeft: 'auto',
          marginRight: 'auto',
          paddingLeft: '24px',
          paddingRight: '24px'
        }}>
            <div ref={contentRef} style={fadeStyle(contentVisible)}>
              <p style={{
              fontFamily: N,
              fontWeight: 400,
              fontSize: '15px',
              color: '#5a5a5a',
              lineHeight: 1.8,
              marginBottom: '48px',
              marginTop: 0
            }}>
                <span>Seja para uma avaria urgente, um curto-circuito ou qualquer emergência elétrica, a{' '}</span>
                <strong style={{
                color: '#1a1a1a',
                fontWeight: 700
              }}>ELECTRONOR</strong>
                <span>{' '}responde com rapidez e profissionalismo. Deslocação S.O.S. imediata, a qualquer hora do dia ou da noite, incluindo feriados e fins-de-semana.</span>
              </p>

              <a href="tel:+351922001920" style={{
              display: 'block',
              fontFamily: N,
              fontWeight: 700,
              fontSize: 'clamp(36px, 8vw, 52px)',
              color: '#1a1a1a',
              textDecoration: 'none',
              lineHeight: 1.1,
              marginBottom: '40px',
              letterSpacing: '-0.02em',
              transition: 'color 0.2s'
            }} onMouseEnter={e => {
              e.currentTarget.style.color = '#4da6c8';
            }} onMouseLeave={e => {
              e.currentTarget.style.color = '#1a1a1a';
            }}>
                (+351) 922 001 920
              </a>

              <div style={{
              marginBottom: '24px'
            }}>
                <a href="https://wa.me/+351922001920" target="_blank" rel="noopener noreferrer" style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                fontFamily: N,
                fontWeight: 700,
                fontSize: '15px',
                color: '#ffffff',
                backgroundColor: '#4da6c8',
                padding: '14px 28px',
                borderRadius: '50px',
                textDecoration: 'none',
                transition: 'background-color 0.2s'
              }} onMouseEnter={e => {
                e.currentTarget.style.backgroundColor = '#3a93b5';
              }} onMouseLeave={e => {
                e.currentTarget.style.backgroundColor = '#4da6c8';
              }}>
                  <MessageCircle size={18} />
                  <span>Enviar Mensagem no WhatsApp</span>
                </a>
              </div>

              <p style={{
              fontFamily: N,
              fontWeight: 400,
              fontSize: '14px',
              color: '#5a5a5a',
              margin: 0
            }}>
                Cobertura no Grande Porto e arredores
              </p>
            </div>
          </div>
        </section>
      </main>

      <FooterShared navigate={navigate} />
    </div>;
};

// ─── Root: Home (router) ─────────────────────────────────────────────────────

export const Home: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('inicio');
  const [transitioning, setTransitioning] = useState(false);
  const [displayPage, setDisplayPage] = useState<Page>('inicio');
  const navigate = useCallback((page: Page) => {
    if (page === displayPage) return;
    setTransitioning(true);
    setTimeout(() => {
      setDisplayPage(page);
      setCurrentPage(page);
      setTransitioning(false);
      window.scrollTo({
        top: 0,
        behavior: 'instant'
      });
    }, 300);
  }, [displayPage]);
  return <div style={{
    opacity: transitioning ? 0 : 1,
    transition: 'opacity 0.3s ease'
  }}>
      {displayPage === 'servicos' && <PageServicos navigate={navigate} />}
      {displayPage === 'sobre-nos' && <PageSobreNos navigate={navigate} />}
      {displayPage === 'urgencia-24h' && <PageUrgencia navigate={navigate} />}
      {displayPage === 'inicio' && <PageInicio navigate={navigate} />}
    </div>;
};