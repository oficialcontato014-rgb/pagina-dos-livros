import React, { useState, useEffect } from "react";
import { 
  Lock, 
  Check, 
  BookOpen, 
  Sparkles, 
  Clock, 
  ArrowRight, 
  ChevronDown, 
  Star, 
  Download, 
  ShieldCheck, 
  CreditCard, 
  QrCode, 
  CheckCircle, 
  RefreshCw, 
  User, 
  Copy, 
  X,
  BookMarked,
  Shield,
  HelpCircle,
  ThumbsUp
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Types
interface Philosopher {
  id: string;
  name: string;
  quote: string;
  coverImage: string;
  color: string;
  glowColor: string;
  summary: string;
  wisdom: string[];
}

export default function App() {
  // States
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [liveViewers, setLiveViewers] = useState<number>(201);
  const [isScrolled, setIsScrolled] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [upsellOpen, setUpsellOpen] = useState(false);
  const [selectedOffer, setSelectedOffer] = useState<"basico" | "completo" | "upsell">("completo");
  const [checkoutStep, setCheckoutStep] = useState<"form" | "payment" | "success">("form");
  const [paymentMethod, setPaymentMethod] = useState<"pix" | "card">("pix");
  const [purchased, setPurchased] = useState(false);
  const [activeBookTab, setActiveBookTab] = useState<string>("platao");
  const [heroMockupSrc, setHeroMockupSrc] = useState("https://i.ibb.co/vx84TKv6/mockup.png");
  const [basicoImageSrc, setBasicoImageSrc] = useState("https://i.ibb.co/6RjV6p9x/platao.jpg");
  
  // Form states
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  // Real-time purchase notifications state
  const [activeNotification, setActiveNotification] = useState<{
    id: number;
    name: string;
    book: string;
    time: string;
  } | null>(null);

  // Dynamic updates: live viewers & 10s purchase notifications
  useEffect(() => {
    // Live viewers interval (every 4s)
    const liveInterval = setInterval(() => {
      setLiveViewers(prev => {
        const change = Math.floor(Math.random() * 5) - 2; // -2 to +2
        const next = prev + change;
        return next < 195 ? 195 : next > 215 ? 215 : next;
      });
    }, 4000);

    // List of names for the purchase notifications
    const names = [
      "Ana Beatriz Souza", "Carlos Eduardo Santos", "Mariana Oliveira", 
      "Lucas Ferreira", "Juliana Lima", "Rodrigo Costa", "Amanda Silva", 
      "Guilherme Ribeiro", "Beatriz Alves", "Matheus Cardoso", "Fernanda Pereira", 
      "Thiago Martins", "Larissa Barbosa", "Vinícius Gomes", "Gabriela Rodrigues", 
      "Felipe Almeida", "Camila Teixeira", "Gustavo Carvalho", "Letícia Mendes", 
      "Daniel Pinto", "Isabela Castro", "André Rocha", "Sofia Azevedo", 
      "Eduardo Nogueira", "Helena Neves", "Leonardo Ramos", "Manuela Vieira", 
      "Heitor Borges", "Carolina Dias", "Bruno Correia"
    ];

    const books = [
      "Coleção Completa (58% OFF)", 
      "Coleção Completa + Brindes Digitais", 
      "Plano Unitário (Livro do Platão)"
    ];

    let lastIndex = -1;

    const showNotification = () => {
      // Pick a random name that is different from previous (to ensure it always rotates)
      let randomIndex = Math.floor(Math.random() * names.length);
      while (randomIndex === lastIndex) {
        randomIndex = Math.floor(Math.random() * names.length);
      }
      lastIndex = randomIndex;
      
      const randomName = names[randomIndex];
      const randomBook = books[Math.floor(Math.random() * books.length)];

      setActiveNotification({
        id: Date.now(),
        name: randomName,
        book: randomBook,
        time: "agora mesmo"
      });

      // Auto dismiss after 4.5 seconds to give a smooth visual breathing room
      setTimeout(() => {
        setActiveNotification(null);
      }, 4500);
    };

    // First notification triggers after 3 seconds
    const firstTimeout = setTimeout(showNotification, 3000);

    // Subsequent notifications repeat exactly every 10 seconds (10000 ms)
    const notificationInterval = setInterval(showNotification, 10000);

    return () => {
      clearInterval(liveInterval);
      clearTimeout(firstTimeout);
      clearInterval(notificationInterval);
    };
  }, []);

  // Listen to page scroll to adjust live badge position
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Philosophers data with the attached cover images
  const philosophers: Philosopher[] = [
    {
      id: "platao",
      name: "Platão",
      quote: "“A arte de questionar o óbvio e enxergar além das aparências”",
      coverImage: "https://i.ibb.co/6RjV6p9x/platao.jpg",
      color: "from-amber-600/20 to-yellow-600/10",
      glowColor: "shadow-amber-500/10 border-amber-500/30",
      summary: "Discípulo de Sócrates e fundador da Academia em Atenas, Platão estruturou as bases de toda a filosofia ocidental com sua teoria das ideias e a busca pela justiça.",
      wisdom: [
        "Mundo das Ideias: O mundo sensível que tocamos é apenas uma sombra imperfeita do mundo inteligível e eterno das ideias puras.",
        "Mito da Caverna: A jornada do ser humano das correntes da ilusão e preconceitos em direção à luz da verdade, razão e conhecimento real.",
        "Justiça na Alma: A harmonia perfeita entre as três partes da alma — a razão (sabedoria), a coragem (fortaleza) e os desejos (temperança)."
      ]
    },
    {
      id: "aristoteles",
      name: "Aristóteles",
      quote: "“Lógica, ética e a busca pela excelência em tudo que você faz”",
      coverImage: "https://i.ibb.co/GvFzKV39/aristoteles.jpg",
      color: "from-orange-600/20 to-amber-700/10",
      glowColor: "shadow-orange-500/10 border-orange-500/30",
      summary: "O grande sistematizador do conhecimento antigo. Aristóteles ensinou Alexandre, o Grande, e estruturou as regras da lógica, biologia e da ética prática.",
      wisdom: [
        "O Meio Termo de Ouro: A virtude não está nos extremos, mas no equilíbrio perfeito. A coragem, por exemplo, é o equilíbrio entre a covardia e a audácia.",
        "Eudaimonia (Felicidade): O propósito final do ser humano é realizar seu potencial único através da virtude activa e do exercício racional.",
        "Ato e Potência: Tudo o que existe possui uma semente interna de desenvolvimento (potência) esperando para florescer na sua realidade plena (ato)."
      ]
    },
    {
      id: "freud",
      name: "Freud",
      quote: "“Compreender o inconsciente que guia suas decisões”",
      coverImage: "https://i.ibb.co/BVnPVMML/freud.jpg",
      color: "from-red-600/20 to-pink-700/10",
      glowColor: "shadow-red-500/10 border-red-500/30",
      summary: "Pai da psicanálise, Freud revolucionou nossa compreensão sobre a mente humana ao mapear o inconsciente e revelar os impulsos invisíveis por trás do comportamento.",
      wisdom: [
        "O Inconsciente: Nossa mente consciente é apenas a ponta do iceberg. A maior parte de nossas escolhas, medos e desejos habita nas profundezas ocultas.",
        "Id, Ego e Superego: O Id busca prazer imediato, o Superego impõe a moral social, e o Ego tenta mediar essa batalha interna diariamente.",
        "Mecanismos de Defesa: Como nosso ego distorce a realidade silenciosamente para nos proteger da angústia excessiva através da repressão e projeção."
      ]
    },
    {
      id: "nietzsche",
      name: "Nietzsche",
      quote: "“Força para criar seus próprios valores e superar seus limites”",
      coverImage: "https://i.ibb.co/rGv8H0Cf/nietzsche.jpg",
      color: "from-cyan-600/20 to-teal-700/10",
      glowColor: "shadow-cyan-500/10 border-cyan-500/30",
      summary: "O filósofo do martelo. Nietzsche desafiou as verdades absolutas da moral tradicional e convidou o indivíduo a se libertar e abraçar a própria existência com paixão.",
      wisdom: [
        "Vontade de Potência: O impulso fundamental que move a vida não é a mera sobrevivência, mas a expansão, a criação e a superação de limites.",
        "O Amor Fati: Aprender a amar o próprio destino, aceitando cada dor e cada triunfo como partes essenciais de uma obra de arte única: sua vida.",
        "O Übermensch (Super-Homem): Aquele que supera a mediocridade do rebanho moral para moldar e dar vida aos seus próprios valores soberanos."
      ]
    },
    {
      id: "jung",
      name: "Jung",
      quote: "“Autoconhecimento profundo e compreensão da psique”",
      coverImage: "https://i.ibb.co/tpPtZmmr/jung.jpg",
      color: "from-green-600/20 to-emerald-700/10",
      glowColor: "shadow-green-500/10 border-green-500/30",
      summary: "Fundador da psicologia analítica, Jung expandiu as fronteiras do inconsciente para o reino dos símbolos sagrados, sonhos e mitos universais compartilhados pela humanidade.",
      wisdom: [
        "Inconsciente Coletivo: Uma camada profunda da mente herdada de nossos ancestrais, preenchida com símbolos arquétipos compartilhados por todas as culturas.",
        "Integração da Sombra: Autoconhecimento exige encarar nossos aspectos ocultos, reprimidos e assustadores, integrando-os para alcançar a totalidade.",
        "Processo de Individuação: O caminho de maturação psíquica e espiritual pelo qual nos tornamos quem realmente fomos feitos para ser."
      ]
    },
    {
      id: "lacan",
      name: "Lacan",
      quote: "“Decifrar a linguagem do desejo e os mistérios do sujeito”",
      coverImage: "https://i.ibb.co/jvpGm4Sh/lacan.jpg",
      color: "from-purple-600/20 to-fuchsia-700/10",
      glowColor: "shadow-purple-500/10 border-purple-500/30",
      summary: "O brilhante e polêmico pensador francês que releu Freud à luz da linguística moderna, revelando como a nossa identidade e nossos desejos são estruturados em palavras.",
      wisdom: [
        "O Estádio do Espelho: A criança constrói sua ilusão de identidade unificada ao ver sua imagem refletida no espelho, um eu que começa no plano imaginário.",
        "O Desejo do Outro: Nós não desejamos coisas de forma neutra. Desejamos aquilo que o Outro deseja, estruturando nossas vidas em busca de reconhecimento.",
        "O Real, o Imaginário e o Simbólico: As três dimensões através das quais nós estruturamos e interpretamos toda a nossa experiência existencial."
      ]
    }
  ];

  // FAQs Accordion Data
  const faqs = [
    {
      question: "Os livros são em formato físico ou digital?",
      answer: "São exclusivamente digitais em formato PDF de alta resolução, otimizados para leitura em qualquer dispositivo (celular, tablet, Kindle ou computador). O acesso é imediato após a confirmação do pagamento."
    },
    {
      question: "O conteúdo é difícil de entender?",
      answer: "Não! Todo o conteúdo foi traduzido e adaptado para uma linguagem simples, prática e direta, sem perder a profundidade filosófica. É ideal tanto para iniciantes quanto para quem já estuda o tema."
    },
    {
      question: "Como recebo meus livros?",
      answer: "Imediatamente após o pagamento, você receberá um e-mail com os links para download seguro de todos os PDFs. O acesso é vitalício."
    },
    {
      question: "E se eu não gostar?",
      answer: "Oferecemos garantia incondicional de 7 dias. Se por qualquer motivo você não gostar da coleção, basta nos enviar um e-mail e devolveremos 100% do seu dinheiro, sem perguntas."
    }
  ];

  // Testimonials Data
  const testimonials = [
    {
      stars: 5,
      text: "“Platão me fez ver o mundo de outra forma. Nunca imaginei que filosofia poderia ser tão prática e acessível. A leitura flui de um jeito incrível.”",
      name: "Ana Clara M.",
      role: "Leitora há 3 meses",
      avatarBg: "bg-amber-600/30 text-amber-300 border-amber-500/40",
      date: "08 de abr de 2026"
    },
    {
      stars: 5,
      text: "“Li o livro do Nietzsche em duas horas e saí transformado. A linguagem é direta, sem enrolação. Vale muito mais do que paguei.”",
      name: "Rafael S.",
      role: "Estudante de Engenharia",
      avatarBg: "bg-cyan-600/30 text-cyan-300 border-cyan-500/40",
      date: "19 de abr de 2026"
    },
    {
      stars: 5,
      text: "“A coleção completa é incrível. Sun Tzu especialmente mudou minha forma de encarar desafios no trabalho e nas negociações do dia a dia.”",
      name: "Mariana L.",
      role: "Gestora de Projetos",
      avatarBg: "bg-green-600/30 text-green-300 border-green-500/40",
      date: "02 de mai de 2026"
    },
    {
      stars: 5,
      text: "“Comprei o de Platão primeiro para testar, mas acabei comprando a coleção logo depois. Não consegui parar de ler, o design dos PDFs é perfeito.”",
      name: "Carlos Eduardo",
      role: "Empreendedor",
      avatarBg: "bg-purple-600/30 text-purple-300 border-purple-500/40",
      date: "15 de mai de 2026"
    },
    {
      stars: 5,
      text: "“mano, papo reto, esse bagulho de Nietzsche mudou minha mente de vdd. ja tentei ler os livro original e nao entendi nada kkkk mas essa versao ta mt mastigada, facil de ler dms slk. vale cada centavo e olha q eu sou pao duro.”",
      name: "Thiago \"Mano\" Costa",
      role: "Membro da comunidade",
      avatarBg: "bg-rose-600/30 text-rose-300 border-rose-500/40",
      date: "27 de mai de 2026"
    },
    {
      stars: 5,
      text: "“mano do ceu... tava meio cético com esse do Sun Tzu pq achava q era papo de coach, mas as dica la serve ate pro lolzinho kkkk brincadeiras a parte, a leitura e super de boa e os pdfs tao muito bonito. comprem sem medo rapazeada!”",
      name: "Lucas R.",
      role: "Estudante",
      avatarBg: "bg-indigo-600/30 text-indigo-300 border-indigo-500/40",
      date: "08 de jun de 2026"
    },
    {
      stars: 5,
      text: "“Gente, chocaada!! o de lacan me deu uns tapa na cara q eu nem sabia q precisava. o material ta impecavel msm, recomendo dms pra qm quer se conhecer melhor, salvou meu relacionamento inclusive kkk”",
      name: "Bia Souza",
      role: "Designer",
      avatarBg: "bg-pink-600/30 text-pink-300 border-pink-500/40",
      date: "18 de jun de 2026"
    },
    {
      stars: 5,
      text: "“nao costumo compra essas coisas na net nao, mas vi o anuncio e arrisquei. kra, sensacional. a leitura e mto fluida e nao te da sono igual aqles livros chatos da escola. so o livro do sun tzu ja vale o preço de tudo, serio msm.”",
      name: "Mateus J.",
      role: "Autônomo",
      avatarBg: "bg-emerald-600/30 text-emerald-300 border-emerald-500/40",
      date: "05 de jul de 2026"
    },
    {
      stars: 5,
      text: "“mto bom de verdade! tava precisando ler algo diferente e essa coleção me surpreendeu. o de platão é maravilhoso, te faz pensa mt sobre a vida... so achei q podia ter mais paginas pq li mt rapido de tao bom kkkk obg aos criadores!!”",
      name: "Camila N.",
      role: "Leitora voraz",
      avatarBg: "bg-teal-600/30 text-teal-300 border-teal-500/40",
      date: "14 de jul de 2026"
    }
  ];

  // Trigger Checkout function
  const openCheckout = (offerType: "basico" | "completo" | "upsell") => {
    setSelectedOffer(offerType);
    setCheckoutStep("payment");
    if (!userName) setUserName("Leitor");
    if (!userEmail) setUserEmail("cliente@exemplo.com");
    setCheckoutOpen(true);
  };

  // Submit Information Step
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (userName && userEmail) {
      setCheckoutStep("payment");
    }
  };

  // Simulate Payment Confirmation
  const handlePaymentConfirm = () => {
    setIsProcessingPayment(true);
    setTimeout(() => {
      setIsProcessingPayment(false);
      setCheckoutStep("success");
      setPurchased(true);
    }, 2500);
  };

  // Simulate copying Pix key
  const copyPixKey = () => {
    setIsCopied(true);
    navigator.clipboard.writeText("00020126580014br.gov.bcb.pix013695fc8883-9bfa-4cda-9bb3-6b71f924df02520400005303986540524.905802BR5925A Mente dos Filosofos6009Sao Paulo62070503***6304CA27");
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-neutral-200 selection:bg-[#c5a059] selection:text-[#050505]">
      
      {/* Floating Live Indicator Badge */}
      <div className={`fixed ${isScrolled ? "top-3" : "top-[50px]"} left-1/2 -translate-x-1/2 z-50 flex items-center flex-nowrap whitespace-nowrap gap-1.5 bg-[#0d0d0d]/90 backdrop-blur-md text-emerald-400 px-2.5 py-1 rounded-full text-[10px] font-mono border border-emerald-500/20 shadow-[0_8px_32px_rgba(0,0,0,0.5)] transition-all duration-300 ease-in-out`}>
        <span className="relative flex h-1.5 w-1.5 shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
        </span>
        <span className="whitespace-nowrap"><strong className="text-white font-semibold">{liveViewers}</strong> pessoas vendo esta página agora</span>
      </div>

      {/* 1. TOP ANNOUNCEMENT BAR & MARQUEE */}
      <div className="relative z-20 w-full overflow-hidden bg-[#0d0d0d] border-b border-neutral-900 py-2.5 text-xs">
        <div className="flex items-center justify-center px-4 max-w-7xl mx-auto">
          
          {/* Infinite Marquee effect (Centered marquee) */}
          <div className="overflow-hidden relative w-full flex items-center justify-center">
            <div className="animate-marquee whitespace-nowrap text-neutral-400 font-medium tracking-wide">
              <span className="mx-4 text-[#c5a059]">✦ Oferta especial por tempo limitado ✦</span>
              <span className="mx-4">Garanta sua coleção com condições especiais hoje</span>
              <span className="mx-4 text-[#c5a059]">✦ Oferta especial por tempo limitado ✦</span>
              <span className="mx-4">Garanta sua coleção com condições especiais hoje</span>
              <span className="mx-4 text-[#c5a059]">✦ Oferta especial por tempo limitado ✦</span>
              <span className="mx-4">Garanta sua coleção com condições especiais hoje</span>
            </div>
          </div>

        </div>
      </div>

      {/* 2. HERO SECTION */}
      <header className="relative z-10 pt-16 pb-12 md:pt-24 md:pb-16 px-4 max-w-7xl mx-auto overflow-hidden">
        {/* Ambient Gold glow behind content */}
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-[#c5a059]/5 blur-[120px] pointer-events-none"></div>

        <div className="flex flex-col items-center text-center max-w-4xl mx-auto space-y-8">
          
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-[1.1]">
            Gigantes da <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#c5a059] via-amber-200 to-[#c5a059] relative">
              Filosofia.
            </span>
          </h1>
          
          <p className="text-neutral-400 text-sm md:text-base max-w-xl mx-auto leading-relaxed font-light">
            A sabedoria dos maiores pensadores da história reunida em uma coleção prática, clara e envolvente.
          </p>

        </div>
      </header>

      {/* Hero Mockup Showcase Below the Hero Header */}
      <section className="relative z-10 max-w-5xl mx-auto px-4 pb-20 flex justify-center">
        <motion.div 
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="relative w-full"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#c5a059]/10 to-transparent blur-3xl rounded-full pointer-events-none"></div>
          <img 
            src={heroMockupSrc} 
            alt="Coleção Completa Gigantes da Filosofia" 
            className="w-full h-auto drop-shadow-[0_30px_60px_rgba(0,0,0,0.95)] filter brightness-[1.03] hover:scale-[1.005] transition-transform duration-500 rounded-lg"
            referrerPolicy="no-referrer"
            onError={() => {
              if (heroMockupSrc.startsWith("https://i.ibb.co/")) {
                setHeroMockupSrc("/input_file_10.png");
              } else if (heroMockupSrc === "/input_file_10.png") {
                setHeroMockupSrc("/input_file_11.png");
              } else if (heroMockupSrc === "/input_file_11.png") {
                setHeroMockupSrc("/input_file_12.png");
              } else if (heroMockupSrc === "/input_file_12.png") {
                setHeroMockupSrc("/input_file_9.png");
              } else if (heroMockupSrc === "/input_file_9.png") {
                setHeroMockupSrc("/input_file_8.png");
              }
            }}
          />
        </motion.div>
      </section>

      {/* 3. STATS & TRUST BAR */}
      <section className="bg-[#0b0b0b] border-y border-neutral-900 py-8 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-y-6 gap-x-12 text-sm text-neutral-400 font-medium">
          
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-amber-500/10 text-[#c5a059]">
              <Star className="w-4 h-4 fill-current" />
            </div>
            <span>Mais de 10.000 leitores</span>
          </div>

          <div className="h-4 w-px bg-neutral-800 hidden lg:block"></div>

          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400">
              <Lock className="w-4 h-4" />
            </div>
            <span>Compra 100% segura</span>
          </div>

          <div className="h-4 w-px bg-neutral-800 hidden lg:block"></div>

          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-blue-500/10 text-blue-400">
              <Clock className="w-4 h-4" />
            </div>
            <span>Acesso imediato</span>
          </div>

          <div className="h-4 w-px bg-neutral-800 hidden lg:block"></div>

          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-400">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <span>Garantia de 7 dias</span>
          </div>

          <div className="h-4 w-px bg-neutral-800 hidden lg:block"></div>

          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-purple-500/10 text-purple-400">
              <Download className="w-4 h-4" />
            </div>
            <span>Download instantâneo</span>
          </div>

        </div>
      </section>

      {/* 4. GENIUSES SECTION - THE 6 CARDS */}
      <section className="py-24 px-4 max-w-7xl mx-auto relative">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-[#c5a059] text-sm font-mono tracking-widest uppercase">Os Pensadores</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight">
            O que cada gênio desperta em você
          </h2>
          <div className="w-20 h-0.5 bg-[#c5a059] mx-auto mt-4 rounded"></div>
        </div>

        {/* 6 Philosopher Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {philosophers.map((philo) => (
            <div 
              key={philo.id}
              className="group relative rounded-2xl bg-neutral-900/30 border border-neutral-900 p-6 flex flex-row items-center gap-5 overflow-hidden transition-all duration-300 hover:border-[#c5a059]/40 hover:bg-[#0b0b0b] hover:shadow-[0_15px_30px_rgba(0,0,0,0.5)] border-gold-glow"
              id={`philosopher-card-${philo.id}`}
            >
              {/* Background gradient on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${philo.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`}></div>
              
              {/* Cover Image container */}
              <div className="w-1/3 flex-shrink-0 relative">
                <div className="relative shadow-2xl rounded-lg overflow-hidden transition-transform duration-300 group-hover:scale-105">
                  <img 
                    src={philo.coverImage} 
                    alt={`Livro do ${philo.name}`}
                    className="w-full h-auto object-cover rounded-lg aspect-[100/150]"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 ring-1 ring-white/10 rounded-lg pointer-events-none"></div>
                </div>
              </div>

              {/* Text contents (Right side) */}
              <div className="w-2/3 space-y-2.5 relative z-10">
                <h3 className="font-serif text-2xl font-semibold text-white tracking-wide group-hover:text-[#c5a059] transition-colors duration-200">
                  {philo.name}
                </h3>
                <p className="text-neutral-400 text-sm italic font-light leading-relaxed group-hover:text-neutral-300 transition-colors duration-200">
                  {philo.quote}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. CONHECIMENTO DENSO, LEITURA LEVE */}
      <section className="py-24 bg-[#080808] border-y border-neutral-900 px-4 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[#c5a059]/3 blur-[120px] pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text */}
          <div className="lg:col-span-5 space-y-6 text-center lg:text-left">
            <h2 className="font-serif text-4xl md:text-5xl font-bold tracking-tight leading-tight">
              <span className="text-white block">Conhecimento denso,</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#c5a059] to-amber-200 italic font-medium">leitura leve.</span>
            </h2>
            <p className="text-neutral-400 font-light leading-relaxed max-w-md mx-auto lg:mx-0">
              Nossa coleção foi desenhada de forma a traduzir conceitos complexos de forma acessível, mantendo o rigor e a genialidade original de cada pensador.
            </p>
          </div>

          {/* Right 2x2 Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            <div className="p-6 rounded-xl bg-neutral-900/40 border border-neutral-800 flex items-start gap-4">
              <div className="p-3 bg-amber-500/10 text-[#c5a059] rounded-lg">
                <span className="text-2xl">🎯</span>
              </div>
              <div className="space-y-1">
                <h4 className="text-white font-medium">Como tomar melhores decisões</h4>
                <p className="text-neutral-400 text-xs leading-relaxed font-light">Equilibre emoção e razão de maneira inteligente frente a escolhas difíceis da vida.</p>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-neutral-900/40 border border-neutral-800 flex items-start gap-4">
              <div className="p-3 bg-amber-500/10 text-[#c5a059] rounded-lg">
                <span className="text-2xl">🔍</span>
              </div>
              <div className="space-y-1">
                <h4 className="text-white font-medium">Pensar com clareza e profundidade</h4>
                <p className="text-neutral-400 text-xs leading-relaxed font-light">Questione preceitos banais e desenvolva um intelecto afiado e perspicaz.</p>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-neutral-900/40 border border-neutral-800 flex items-start gap-4">
              <div className="p-3 bg-amber-500/10 text-[#c5a059] rounded-lg">
                <span className="text-2xl">🔥</span>
              </div>
              <div className="space-y-1">
                <h4 className="text-white font-medium">Controlar emoções e reações</h4>
                <p className="text-neutral-400 text-xs leading-relaxed font-light">Estude o inconsciente de forma prática para não sabotar suas conquistas.</p>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-neutral-900/40 border border-neutral-800 flex items-start gap-4">
              <div className="p-3 bg-amber-500/10 text-[#c5a059] rounded-lg">
                <span className="text-2xl">💬</span>
              </div>
              <div className="space-y-1">
                <h4 className="text-white font-medium">Persuasão e comunicação eficaz</h4>
                <p className="text-neutral-400 text-xs leading-relaxed font-light">Domine os mistérios do desejo de Lacan para se fazer ouvir em qualquer debate.</p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 6. TESTIMONIALS SECTION */}
      <section className="py-24 bg-[#080808] border-y border-neutral-900 px-4">
        <div className="max-w-7xl mx-auto space-y-16">
          
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-[#c5a059] text-sm font-mono tracking-widest uppercase">Opiniões</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight">
              O que dizem os leitores
            </h2>
            <div className="flex items-center justify-center gap-2 mt-4 text-[#c5a059]">
              <span className="font-mono text-xl font-bold text-white">4.9</span>
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current text-[#c5a059]" />
                ))}
              </div>
              <span className="text-xs text-neutral-400 font-light ml-1">de mais de 10.000 leitores</span>
            </div>
          </div>

          {/* Testimonial grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {testimonials.map((test, index) => (
              <div 
                key={index}
                className="p-6 rounded-2xl bg-neutral-950 border border-neutral-900 flex flex-col justify-between space-y-6 hover:border-neutral-800 transition-all duration-300"
              >
                <div className="space-y-4">
                  {/* Stars */}
                  <div className="flex text-[#c5a059]">
                    {[...Array(test.stars)].map((_, i) => (
                      <Star key={i} className="w-4.5 h-4.5 fill-current" />
                    ))}
                  </div>
                  {/* Text */}
                  <p className="text-neutral-300 leading-relaxed font-light text-sm italic">
                    {test.text}
                  </p>
                </div>

                {/* Profile Header */}
                <div className="flex items-center gap-3 pt-4 border-t border-neutral-900">
                  <div className={`w-9.5 h-9.5 rounded-full flex items-center justify-center text-xs font-bold border ${test.avatarBg} shrink-0`}>
                    {test.name.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-white font-medium text-sm truncate">{test.name}</h4>
                    <div className="flex items-center gap-1.5 text-neutral-500 text-[11px] font-light flex-wrap">
                      <span>{test.role}</span>
                      <span>•</span>
                      <span>{test.date}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 7. OFFERS / PRICING SECTION */}
      <section id="offers" className="py-24 px-4 max-w-7xl mx-auto relative">

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto items-stretch">
          
          {/* Offer 1: Básico */}
          <div className="rounded-2xl bg-neutral-950 border border-neutral-800 p-8 flex flex-col justify-between transition-all duration-300 hover:border-neutral-700 relative">
            <span className="absolute top-4 right-4 text-[10px] bg-neutral-900 text-neutral-400 font-mono py-1 px-2.5 rounded-full uppercase border border-neutral-800">
              Básico
            </span>
            
            <div className="space-y-6">
              <div className="flex justify-center py-4">
                <img 
                  src={basicoImageSrc} 
                  alt="Platão Básico" 
                  className="h-44 w-auto object-contain rounded shadow-lg shadow-black/80 aspect-[100/150]"
                  referrerPolicy="no-referrer"
                  onError={() => {
                    if (basicoImageSrc.startsWith("https://i.ibb.co/")) {
                      setBasicoImageSrc("/input_file_11.png");
                    } else if (basicoImageSrc === "/input_file_11.png") {
                      setBasicoImageSrc("/input_file_10.png");
                    } else if (basicoImageSrc === "/input_file_10.png") {
                      setBasicoImageSrc("/input_file_2.png");
                    } else if (basicoImageSrc === "/input_file_2.png") {
                      setBasicoImageSrc("https://images.unsplash.com/photo-1580870013141-3b13c5100f15?auto=format&fit=crop&q=80&w=600");
                    }
                  }}
                />
              </div>

              <div className="space-y-2 text-center md:text-left">
                <h3 className="font-serif text-2xl font-bold text-white">Plano Unitário</h3>
                <p className="text-neutral-400 text-xs">Ideal para conhecer o formato didático da coleção</p>
              </div>

              <hr className="border-neutral-900" />

              <div className="space-y-1 text-center md:text-left">
                <span className="text-neutral-400 text-xs uppercase tracking-wider font-semibold block">Por Apenas</span>
                <div className="flex items-baseline justify-center md:justify-start gap-1">
                  <span className="text-lg font-light text-neutral-400">R$</span>
                  <span className="text-5xl font-extrabold text-white tracking-tight">9,90</span>
                </div>
              </div>

              <hr className="border-neutral-900" />

              {/* List of Features */}
              <ul className="space-y-3.5 text-sm text-neutral-300">
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>Livro completo do Platão</span>
                </li>
                <li className="flex items-center gap-2.5 text-neutral-600 line-through decoration-neutral-800">
                  <Check className="w-4 h-4 text-neutral-700 shrink-0" />
                  <span>Livro do Aristóteles</span>
                </li>
                <li className="flex items-center gap-2.5 text-neutral-600 line-through decoration-neutral-800">
                  <Check className="w-4 h-4 text-neutral-700 shrink-0" />
                  <span>Livros de Freud & Lacan</span>
                </li>
                <li className="flex items-center gap-2.5 text-neutral-600 line-through decoration-neutral-800">
                  <Check className="w-4 h-4 text-neutral-700 shrink-0" />
                  <span>Livros de Nietzsche & Jung</span>
                </li>
              </ul>
            </div>

            <div className="pt-8">
              <button 
                onClick={() => setUpsellOpen(true)}
                className="w-full py-4 rounded-xl border border-neutral-700 hover:bg-neutral-900 text-white font-semibold tracking-wide transition-all duration-200 active:scale-[0.98]"
              >
                Aproveitar a Oferta
              </button>
            </div>
          </div>

          {/* Offer 2: Coleção Completa */}
          <div className="rounded-2xl bg-neutral-950 border border-[#c5a059]/60 p-8 flex flex-col justify-between transition-all duration-300 hover:border-[#c5a059] relative shadow-[0_0_40px_rgba(197,160,89,0.07)]">
            {/* Highly Recommended Badge */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#c5a059] to-amber-600 text-[#050505] text-[11px] font-bold py-1 px-4 rounded-full uppercase tracking-wider shadow-lg shadow-amber-950/20 whitespace-nowrap flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> RECOMENDADO
            </div>
            
            <div className="space-y-6 pt-2">
              <div className="flex justify-center py-4">
                <img 
                  src="https://i.ibb.co/G3HFB1dN/traced-Design-sem-nome-1.png" 
                  alt="Coleção Completa Mockup" 
                  className="h-80 w-auto object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.8)] filter brightness-[1.05] rounded transition-transform duration-300 hover:scale-[1.03]"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="space-y-2 text-center md:text-left">
                <h3 className="font-serif text-2xl font-bold text-white flex items-center gap-2 justify-center md:justify-start">
                  Coleção Completa 
                  <span className="text-[11px] font-sans font-semibold bg-emerald-950 text-emerald-400 border border-emerald-900/50 py-0.5 px-2 rounded">
                    58% OFF
                  </span>
                </h3>
                <p className="text-[#c5a059] text-xs font-medium">Os 6 mestres fundamentais + brindes digitais</p>
              </div>

              <hr className="border-neutral-900" />

              <div className="space-y-1 text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-2">
                  <span className="text-xs text-neutral-500 line-through">De R$ 59,90</span>
                  <span className="bg-[#1c1c11] text-[#c5a059] text-[10px] px-2 py-0.5 rounded border border-amber-950/20 font-mono">Você economiza R$ 35,00</span>
                </div>
                <div className="flex items-baseline justify-center md:justify-start gap-1">
                  <span className="text-lg font-light text-[#c5a059]">R$</span>
                  <span className="text-5xl font-extrabold text-[#c5a059] tracking-tight">24,90</span>
                </div>
              </div>

              <hr className="border-neutral-900" />

              {/* List of Features */}
              <ul className="space-y-3.5 text-sm text-neutral-300">
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-amber-500 shrink-0" />
                  <span className="font-medium text-white">Todos os 6 Livros Digitais Completos:</span>
                </li>
                <li className="grid grid-cols-2 gap-x-2 gap-y-1.5 pl-6 text-xs text-neutral-400 font-light">
                  <span>• Platão</span>
                  <span>• Aristóteles</span>
                  <span>• Freud</span>
                  <span>• Nietzsche</span>
                  <span>• Jung</span>
                  <span>• Lacan</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>Acesso imediato e vitalício</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-amber-500 shrink-0" />
                  <span> PDFs de altíssima definição otimizados</span>
                </li>
              </ul>
            </div>

            <div className="pt-8">
              <a 
                href="https://pay.wiapy.com/VL7SlgWO7qxD"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center py-4 rounded-xl bg-gradient-to-r from-[#c5a059] to-[#d4b475] text-[#050505] font-bold tracking-wide hover:brightness-115 transition-all duration-200 active:scale-[0.98] shadow-md shadow-amber-950/20"
              >
                Aproveitar a Oferta Completa
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* 8. FAQ ACCORDIONS */}
      <section className="py-24 px-4 max-w-4xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-[#c5a059] text-sm font-mono tracking-widest uppercase">Dúvidas</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight">
            Antes de decidir
          </h2>
          <p className="text-neutral-400 font-light">Perguntas frequentes sobre a coleção.</p>
        </div>

        {/* FAQ Accordions list */}
        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = activeFaq === index;
            return (
              <div 
                key={index}
                className="rounded-xl border border-neutral-900 bg-neutral-950 overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => setActiveFaq(isOpen ? null : index)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 text-white font-medium hover:text-[#c5a059] transition-colors duration-200"
                >
                  <span className="text-base font-medium">{faq.question}</span>
                  <ChevronDown className={`w-5 h-5 text-neutral-500 transition-transform duration-300 shrink-0 ${isOpen ? "rotate-180 text-[#c5a059]" : ""}`} />
                </button>
                
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 text-neutral-400 text-sm leading-relaxed font-light border-t border-neutral-900/60 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* 9. GUARANTEE SECTION */}
      <section className="py-24 bg-[#080808] border-y border-neutral-900 px-4 relative overflow-hidden">
        {/* Ambient background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-[#c5a059]/3 blur-[100px] pointer-events-none"></div>

        <div className="max-w-4xl mx-auto relative z-10">
          <div className="rounded-3xl bg-neutral-950 border border-neutral-900 p-8 md:p-12 shadow-[0_16px_48px_rgba(0,0,0,0.6)] flex flex-col md:flex-row items-center gap-8 md:gap-12">
            
            {/* Visual element (Badge / Shield) */}
            <div className="relative shrink-0 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full bg-[#c5a059]/10 blur-xl animate-pulse"></div>
              <div className="relative w-24 h-24 md:w-32 md:h-32 rounded-full border border-[#c5a059]/30 bg-neutral-900 flex flex-col items-center justify-center text-center shadow-inner">
                <ShieldCheck className="w-10 h-10 md:w-14 md:h-14 text-[#c5a059] mb-1" />
                <span className="font-serif text-sm md:text-base font-bold text-white leading-none">7 dias</span>
                <span className="text-[9px] text-[#c5a059] uppercase tracking-wider font-mono font-bold mt-0.5">de garantia</span>
              </div>
            </div>

            {/* Guarantee details */}
            <div className="flex-1 space-y-4 text-center md:text-left">
              <span className="text-[#c5a059] text-xs font-mono tracking-widest uppercase block">Segurança Total</span>
              <h3 className="font-serif text-2xl md:text-3xl font-bold text-white tracking-tight">
                Sua satisfação garantida ou seu dinheiro de volta
              </h3>
              <p className="text-neutral-400 font-light leading-relaxed text-sm md:text-base">
                Queremos que você tome essa decisão com total tranquilidade. Adquira a coleção hoje, leia os resumos práticos e explore os bônus exclusivos. Se em até <strong className="text-white font-medium">7 dias</strong> você sentir que o material não agregou valor real ao seu dia a dia, basta nos enviar uma mensagem. Devolvemos <strong className="text-white font-medium">100% do seu dinheiro</strong> de forma integral, sem burocracia ou letras miúdas. O risco é todo nosso.
              </p>
              
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-6 gap-y-2.5 pt-2 text-xs font-mono text-neutral-500">
                <div className="flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-emerald-500" />
                  <span>Reembolso sem burocracia</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-emerald-500" />
                  <span>Acesso imediato protegido</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 10. BOTTOM FINAL HERO CALL-TO-ACTION */}
      <section className="py-28 bg-[#0b0b0b] border-t border-neutral-900 px-4 text-center relative overflow-hidden">
        {/* Ambient radial lighting */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#c5a059]/4 blur-[130px] pointer-events-none"></div>

        <div className="max-w-3xl mx-auto space-y-8 relative z-10">
          <h2 className="font-serif text-4xl md:text-6xl font-bold text-white tracking-tight leading-tight">
            Comece hoje a pensar como os maiores filósofos da história.
          </h2>
          <p className="text-neutral-400 text-base md:text-lg max-w-xl mx-auto leading-relaxed font-light">
            Junte-se a mais de 10.000 leitores que já transformaram sua forma de pensar, agir e tomar decisões.
          </p>
          
          <div className="pt-4">
            <a 
              href="https://pay.wiapy.com/VL7SlgWO7qxD"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block w-full sm:w-auto px-10 py-5 rounded-xl bg-gradient-to-r from-[#c5a059] to-[#d4b475] text-[#050505] font-bold text-lg tracking-wide hover:brightness-110 active:scale-[0.98] transition-all duration-200 shadow-xl shadow-amber-950/20 text-center"
              id="bottom-cta-button"
            >
              QUERO COMEÇAR AGORA
            </a>
          </div>

          {/* Quick trust metrics horizontally */}
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3.5 pt-8 text-xs text-neutral-500 font-medium">
            <span className="flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-neutral-600" />
              Compra 100% segura
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-neutral-600" />
              Acesso imediato
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-neutral-600" />
              Garantia de 7 dias
            </span>
          </div>
        </div>
      </section>

      {/* 10. DIGITAL ACCESS PANEL - SHOWS ONCE PURCHASED */}
      <AnimatePresence>
        {purchased && (
          <motion.section 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="py-24 bg-gradient-to-b from-[#050505] to-[#0a0a0a] border-t border-[#c5a059]/30 px-4"
          >
            <div className="max-w-5xl mx-auto space-y-12">
              
              <div className="text-center space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/50 border border-emerald-900/50 text-emerald-400 text-xs font-mono">
                  <CheckCircle className="w-3.5 h-3.5" /> Coleção Adquirida com Sucesso!
                </div>
                <h2 className="font-serif text-4xl font-bold text-white">Leitor Digital Integrado</h2>
                <p className="text-neutral-400 font-light max-w-xl mx-auto text-sm">
                  Selecione um filósofo abaixo para começar a explorar a sabedoria condensada imediatamente.
                </p>
              </div>

              {/* Philosopher Book Tabs */}
              <div className="flex flex-wrap items-center justify-center gap-2 border-b border-neutral-900 pb-4">
                {philosophers.map((philo) => (
                  <button
                    key={philo.id}
                    onClick={() => setActiveBookTab(philo.id)}
                    className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
                      activeBookTab === philo.id 
                        ? "bg-[#c5a059] text-[#050505] font-bold shadow-md shadow-amber-950/20" 
                        : "bg-neutral-900/50 hover:bg-neutral-900 text-neutral-400 hover:text-white"
                    }`}
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    {philo.name}
                  </button>
                ))}
              </div>

              {/* Selected book active viewer */}
              {philosophers.filter(p => p.id === activeBookTab).map((philo) => (
                <div 
                  key={philo.id} 
                  className="grid grid-cols-1 md:grid-cols-12 gap-8 bg-neutral-950/80 border border-neutral-900 rounded-2xl p-6 md:p-8"
                >
                  {/* Left Cover aspect */}
                  <div className="md:col-span-4 flex flex-col items-center justify-center space-y-4">
                    <img 
                      src={philo.coverImage} 
                      alt={philo.name} 
                      className="w-48 h-auto object-cover rounded-xl shadow-2xl border border-neutral-800 aspect-[100/150]"
                      referrerPolicy="no-referrer"
                    />
                    <div className="text-center">
                      <span className="text-[11px] font-mono uppercase bg-neutral-900 text-neutral-400 px-3 py-1 rounded-full border border-neutral-800">
                        PDF Completo Liberado
                      </span>
                    </div>
                  </div>

                  {/* Right book description and content */}
                  <div className="md:col-span-8 space-y-6">
                    <div className="space-y-2">
                      <h3 className="font-serif text-3xl font-bold text-white tracking-wide">{philo.name}</h3>
                      <p className="text-[#c5a059] font-serif text-sm italic">{philo.quote}</p>
                    </div>

                    <p className="text-neutral-400 text-sm leading-relaxed font-light">
                      {philo.summary}
                    </p>

                    <div className="space-y-4 bg-neutral-900/40 p-5 rounded-xl border border-neutral-900">
                      <h4 className="text-white text-xs font-mono uppercase tracking-wider font-semibold">Tópicos Fundamentais Contidos no Livro:</h4>
                      <ul className="space-y-3">
                        {philo.wisdom.map((item, idx) => {
                          const [title, desc] = item.split(":");
                          return (
                            <li key={idx} className="text-sm flex items-start gap-2 text-neutral-300">
                              <span className="text-[#c5a059] font-bold mt-0.5">•</span>
                              <span>
                                <strong className="text-white font-medium">{title}:</strong>
                                <span className="font-light text-neutral-400"> {desc}</span>
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    </div>

                    <div className="flex flex-wrap gap-4 pt-2">
                      <button 
                        onClick={() => alert(`Simulação: O download em PDF do livro de ${philo.name} iniciará automaticamente em instantes!`)}
                        className="px-6 py-3 rounded-lg bg-neutral-900 hover:bg-neutral-850 border border-neutral-800 text-white text-sm font-medium hover:text-[#c5a059] transition-all duration-200 flex items-center gap-2"
                      >
                        <Download className="w-4 h-4" /> Baixar PDF Completo
                      </button>
                      <button 
                        onClick={() => alert("Simulação: Acesso total liberado! Você receberá todos os materiais em seu e-mail cadastrado.")}
                        className="px-6 py-3 rounded-lg bg-neutral-900 hover:bg-neutral-850 border border-neutral-800 text-white text-sm font-medium hover:text-emerald-400 transition-all duration-200 flex items-center gap-2"
                      >
                        <ShieldCheck className="w-4 h-4" /> Áudio Book (Bônus)
                      </button>
                    </div>

                  </div>
                </div>
              ))}

            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* 11. FOOTER BAR */}
      <footer className="bg-[#030303] border-t border-neutral-950 py-12 px-4 text-xs text-neutral-500 font-light">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          
          {/* Logo Name */}
          <div className="space-y-1">
            <h4 className="font-serif text-lg font-bold text-[#c5a059] tracking-wide">A Mente dos Filósofos</h4>
            <p className="text-[10px] text-neutral-600">Reunindo a maior sabedoria da humanidade</p>
          </div>

          {/* Copyrights */}
          <div>
            <p>© 2026 A Mente dos Filósofos. Todos os direitos reservados.</p>
            <p className="text-[10px] text-neutral-700 mt-1">Desenvolvido em ambiente de alta fidelidade</p>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6 text-neutral-400 font-medium">
            <a href="#" className="hover:text-[#c5a059] transition-colors">Política de Privacidade</a>
            <span className="text-neutral-800">|</span>
            <a href="#" className="hover:text-[#c5a059] transition-colors">Termos de Uso</a>
          </div>

        </div>
      </footer>

      {/* 11.5. SPECIAL UPSELL MODAL OVERLAY */}
      <AnimatePresence>
        {upsellOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Dark glass backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setUpsellOpen(false)}
              className="absolute inset-0 bg-[#000000]/85 backdrop-blur-md"
            ></motion.div>

            {/* Upsell Card */}
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: "spring", duration: 0.4 }}
              className="relative w-full max-w-lg bg-[#0a0a0a] border border-[#c5a059]/40 rounded-3xl shadow-[0_24px_64px_rgba(197,160,89,0.15)] overflow-hidden z-10 p-6 md:p-8 space-y-6 text-center"
            >
              {/* Top Pulse Badge */}
              <div className="mx-auto inline-flex items-center gap-1.5 bg-amber-500/10 border border-amber-500/30 text-[#c5a059] px-3.5 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider font-semibold animate-pulse">
                <Sparkles className="w-3.5 h-3.5" /> Oferta única e exclusiva
              </div>

              {/* Title */}
              <div className="space-y-2">
                <h3 className="font-serif text-2xl md:text-3xl font-bold text-white tracking-tight">
                  Espere! Leve a <span className="text-[#c5a059]">Coleção Completa</span> por quase o mesmo preço
                </h3>
                <p className="text-neutral-400 text-xs md:text-sm leading-relaxed font-light">
                  Em vez de levar apenas o livro de Platão por R$ 9,90... Que tal liberar o conhecimento de <strong className="text-white font-medium">todos os 6 grandes filósofos</strong> com desconto máximo?
                </p>
              </div>

              {/* Image of the 24.90 Plan */}
              <div className="flex justify-center py-2">
                <img 
                  src="https://i.ibb.co/G3HFB1dN/traced-Design-sem-nome-1.png" 
                  alt="Coleção Completa Mockup" 
                  className="h-56 md:h-72 w-auto object-contain drop-shadow-[0_16px_32px_rgba(0,0,0,0.85)] filter brightness-[1.05] rounded transition-transform duration-300 hover:scale-[1.03]"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Offer details box */}
              <div className="p-4 rounded-2xl bg-neutral-950 border border-neutral-900 text-left space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-amber-500/10 text-[#c5a059] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="text-white text-xs font-medium">Os 6 Livros Digitais Completos</h4>
                    <p className="text-[11px] text-neutral-500 font-light">Platão, Aristóteles, Freud, Nietzsche, Jung e Lacan.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-amber-500/10 text-[#c5a059] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="text-white text-xs font-medium">Todos os Bônus Exclusivos</h4>
                    <p className="text-[11px] text-neutral-500 font-light">Mapas mentais, guias práticos e audiolivros inclusos.</p>
                  </div>
                </div>

                {/* Price Display */}
                <div className="pt-2 border-t border-neutral-900 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-neutral-500 line-through block">De R$ 24,90</span>
                    <span className="text-xs text-neutral-400">Somente agora por:</span>
                  </div>
                  <div className="text-right">
                    <div className="flex items-baseline gap-1 justify-end">
                      <span className="text-sm font-light text-[#c5a059]">R$</span>
                      <span className="text-3xl font-extrabold text-[#c5a059] tracking-tight">19,90</span>
                    </div>
                    <span className="text-[10px] text-emerald-400 font-mono font-medium block">Você economiza + R$ 5,00</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <a 
                  href="https://pay.wiapy.com/j8tpnS8SnKLS"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setUpsellOpen(false)}
                  className="block w-full text-center py-4 rounded-xl bg-gradient-to-r from-[#c5a059] to-amber-600 text-[#050505] font-bold text-sm tracking-wide hover:brightness-110 active:scale-[0.98] transition-all duration-200 shadow-xl shadow-amber-950/20"
                >
                  SIM! QUERO A COLEÇÃO COMPLETA POR R$ 19,90
                </a>
                
                <a 
                  href="https://pay.wiapy.com/bgSBC6pCGx2G"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setUpsellOpen(false)}
                  className="block w-full text-center py-3 rounded-xl border border-neutral-800 hover:border-neutral-700 hover:bg-neutral-900 text-neutral-500 hover:text-neutral-300 font-medium text-xs tracking-wide transition-all duration-200"
                >
                  Não, obrigado. Quero apenas o livro de Platão por R$ 9,90
                </a>
              </div>

              {/* Timer warning */}
              <div className="flex items-center justify-center gap-1.5 text-[10px] font-mono text-neutral-500">
                <Clock className="w-3.5 h-3.5 text-amber-500 animate-spin" style={{ animationDuration: '4s' }} />
                <span>Essa oportunidade expira assim que fechar esta janela.</span>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 12. SIMULATED CHECKOUT MODAL OVERLAY */}
      <AnimatePresence>
        {checkoutOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Dark glass backdrop background */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCheckoutOpen(false)}
              className="absolute inset-0 bg-[#000000]/80 backdrop-blur-sm"
            ></motion.div>

            {/* Modal Body Card */}
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: "spring", duration: 0.4 }}
              className="relative w-full max-w-lg bg-[#0d0d0d] border border-neutral-800 rounded-2xl shadow-2xl overflow-hidden z-10"
            >
              
              {/* Top title bar */}
              <div className="bg-[#111111] border-b border-neutral-900 px-6 py-4 flex items-center justify-between">
                <div className="space-y-0.5">
                  <h3 className="text-white font-medium text-lg font-serif">Simulação de Pagamento Seguro</h3>
                  <p className="text-neutral-500 text-xs">
                    {selectedOffer === "completo" ? "Adquirindo Coleção Completa — R$ 24,90" : selectedOffer === "upsell" ? "Adquirindo Coleção Completa (Oferta Especial) — R$ 19,90" : "Adquirindo Livro Platão (Básico) — R$ 9,90"}
                  </p>
                </div>
                <button 
                  onClick={() => setCheckoutOpen(false)}
                  className="p-1 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-900 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Progress Steps Indicators */}
              <div className="grid grid-cols-2 text-center border-b border-neutral-900/60 text-xs font-medium bg-[#0a0a0a] py-3 text-neutral-500">
                <span className={`${checkoutStep === "payment" ? "text-[#c5a059]" : checkoutStep === "success" ? "text-emerald-400" : ""}`}>
                  1. Pagamento
                </span>
                <span className={`${checkoutStep === "success" ? "text-emerald-400" : ""}`}>
                  2. Acesso Liberado
                </span>
              </div>

              {/* Step 2: Payment options */}
              {checkoutStep === "payment" && (
                <div className="p-6 space-y-6">
                  
                  {/* Select payment tab */}
                  <div className="grid grid-cols-2 gap-2 bg-[#090909] p-1.5 rounded-lg border border-neutral-900">
                    <button
                      onClick={() => setPaymentMethod("pix")}
                      className={`py-2 px-3 rounded-md text-xs font-semibold flex items-center justify-center gap-1.5 transition-all duration-200 ${
                        paymentMethod === "pix" 
                          ? "bg-[#c5a059]/10 border border-[#c5a059]/30 text-[#c5a059]" 
                          : "text-neutral-400 hover:text-white"
                      }`}
                    >
                      <QrCode className="w-3.5 h-3.5" /> Pix Instantâneo
                    </button>
                    <button
                      onClick={() => setPaymentMethod("card")}
                      className={`py-2 px-3 rounded-md text-xs font-semibold flex items-center justify-center gap-1.5 transition-all duration-200 ${
                        paymentMethod === "card" 
                          ? "bg-[#c5a059]/10 border border-[#c5a059]/30 text-[#c5a059]" 
                          : "text-neutral-400 hover:text-white"
                      }`}
                    >
                      <CreditCard className="w-3.5 h-3.5" /> Cartão de Crédito
                    </button>
                  </div>

                  {/* PIX Option rendering */}
                  {paymentMethod === "pix" && (
                    <div className="space-y-5 text-center">
                      <div className="bg-white p-4 rounded-xl inline-block shadow-lg mx-auto">
                        {/* High-fidelity fake QR Code representing PIX */}
                        <div className="relative w-40 h-40 bg-neutral-100 flex items-center justify-center text-black font-semibold text-xs border border-neutral-200">
                          {/* Simulated QR block layout */}
                          <div className="absolute inset-2 grid grid-cols-5 grid-rows-5 gap-1.5 opacity-80">
                            {[...Array(25)].map((_, i) => (
                              <div 
                                key={i} 
                                className={`rounded-xs ${
                                  (i % 3 === 0 || i % 7 === 0 || i === 0 || i === 4 || i === 20 || i === 24) 
                                    ? "bg-neutral-900" 
                                    : "bg-transparent"
                                }`}
                              ></div>
                            ))}
                          </div>
                          <span className="relative z-10 bg-white px-2 py-1 rounded text-[10px] tracking-widest font-mono text-neutral-900 border border-neutral-200 uppercase font-bold">
                            PIX COP-S
                          </span>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <p className="text-white text-sm font-medium">Copie o código Copia e Cola abaixo:</p>
                        <p className="text-neutral-500 text-xs">Simule o pagamento clicando no botão de confirmação.</p>
                      </div>

                      {/* Pix Key copy paste string */}
                      <div className="flex items-center gap-2 bg-[#090909] p-3 rounded-lg border border-neutral-900 text-xs text-left">
                        <span className="truncate text-neutral-400 font-mono select-all flex-grow">
                          00020126580014br.gov.bcb.pix013695fc8883-9bfa-4cda-9bb3-6b71f924df02...
                        </span>
                        <button 
                          onClick={copyPixKey}
                          className="p-1 text-[#c5a059] hover:bg-[#c5a059]/10 rounded transition-colors shrink-0 flex items-center gap-1 font-semibold"
                        >
                          <Copy className="w-4.5 h-4.5" />
                          <span>{isCopied ? "Copiado!" : "Copiar"}</span>
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Credit Card option rendering */}
                  {paymentMethod === "card" && (
                    <div className="space-y-4">
                      <div className="space-y-1.5">
                        <label className="text-xs text-neutral-400 font-medium">Número do Cartão (Simulação)</label>
                        <input 
                          type="text" 
                          placeholder="4444 5555 6666 7777"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value.replace(/\s?/g, '').replace(/(\d{4})/g, '$1 ').trim().substring(0, 19))}
                          className="w-full px-4 py-3 rounded-lg bg-neutral-900 border border-neutral-800 text-white placeholder-neutral-700 focus:outline-none focus:border-[#c5a059] text-sm font-mono"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs text-neutral-400 font-medium">Nome do Titular</label>
                        <input 
                          type="text" 
                          placeholder="JOAO DA SILVA"
                          value={cardName}
                          onChange={(e) => setCardName(e.target.value.toUpperCase())}
                          className="w-full px-4 py-3 rounded-lg bg-neutral-900 border border-neutral-800 text-white placeholder-neutral-700 focus:outline-none focus:border-[#c5a059] text-sm uppercase"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs text-neutral-400 font-medium">Validade</label>
                          <input 
                            type="text" 
                            placeholder="MM/AA"
                            value={cardExpiry}
                            onChange={(e) => setCardExpiry(e.target.value)}
                            maxLength={5}
                            className="w-full px-4 py-3 rounded-lg bg-neutral-900 border border-neutral-800 text-white placeholder-neutral-700 focus:outline-none focus:border-[#c5a059] text-sm font-mono"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs text-neutral-400 font-medium">Código CVV</label>
                          <input 
                            type="password" 
                            placeholder="123"
                            value={cardCvv}
                            onChange={(e) => setCardCvv(e.target.value)}
                            maxLength={3}
                            className="w-full px-4 py-3 rounded-lg bg-neutral-900 border border-neutral-800 text-white placeholder-neutral-700 focus:outline-none focus:border-[#c5a059] text-sm font-mono"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Submit pay simulator button */}
                  <div className="pt-2">
                    <button 
                      onClick={handlePaymentConfirm}
                      disabled={isProcessingPayment}
                      className="w-full py-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-black font-bold text-sm tracking-wide hover:brightness-105 transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      {isProcessingPayment ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin" />
                          Processando Pagamento Simulado...
                        </>
                      ) : (
                        <>
                          <CheckCircle className="w-4 h-4" />
                          Confirmar Pagamento de R$ {selectedOffer === "completo" ? "24,90" : selectedOffer === "upsell" ? "19,90" : "9,90"}
                        </>
                      )}
                    </button>
                  </div>

                </div>
              )}

              {/* Step 3: Success message */}
              {checkoutStep === "success" && (
                <div className="p-8 text-center space-y-6">
                  
                  <div className="w-16 h-16 rounded-full bg-emerald-950 border border-emerald-500/50 flex items-center justify-center mx-auto text-emerald-400 shadow-lg shadow-emerald-950/30">
                    <Check className="w-8 h-8" />
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-serif text-3xl font-bold text-white">Parabéns, {userName.split(" ")[0]}!</h4>
                    <p className="text-neutral-400 text-sm leading-relaxed max-w-sm mx-auto">
                      Seu pagamento de R$ {selectedOffer === "completo" ? "24,90" : selectedOffer === "upsell" ? "19,90" : "9,90"} foi recebido com sucesso.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-[#091510] border border-emerald-950 text-emerald-400 text-xs font-medium max-w-sm mx-auto">
                    🚀 Acesso vitalício liberado! Verifique seu e-mail <strong>{userEmail}</strong> ou clique abaixo para ler diretamente na página.
                  </div>

                  <div className="pt-4 max-w-sm mx-auto space-y-3">
                    <button 
                      onClick={() => {
                        setCheckoutOpen(false);
                        // Smooth scroll to digital library section
                        setTimeout(() => {
                          const element = document.getElementById("philosopher-card-platao");
                          element?.scrollIntoView({ behavior: "smooth" });
                        }, 300);
                      }}
                      className="w-full py-4 rounded-xl bg-gradient-to-r from-[#c5a059] to-[#d4b475] text-[#050505] font-bold text-sm tracking-wide"
                    >
                      Começar a Ler no Site
                    </button>
                    <button 
                      onClick={() => alert("Simulação: Os arquivos PDF foram compactados e o download de 6 PDFs de alta definição começará agora!")}
                      className="w-full py-3.5 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-300 font-semibold text-xs hover:text-white"
                    >
                      Fazer Download de Todos os PDFs
                    </button>
                  </div>

                </div>
              )}

            </motion.div>

          </div>
        )}
      </AnimatePresence>

      {/* 13. TOAST SOCIAL PROOF NOTIFICATION */}
      <AnimatePresence>
        {activeNotification && (
          <motion.div
            initial={{ opacity: 0, x: -50, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
            exit={{ opacity: 0, x: -30, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="fixed bottom-4 left-4 z-50 max-w-[280px] bg-neutral-950/95 backdrop-blur-md border border-[#c5a059]/20 rounded-lg p-2.5 shadow-[0_8px_24px_rgba(0,0,0,0.5)] flex items-start gap-2"
            id="toast-notification"
          >
            {/* Success icon in a beautiful subtle amber ring */}
            <div className="w-7 h-7 rounded-full bg-[#c5a059]/10 border border-[#c5a059]/20 flex items-center justify-center text-[#c5a059] shrink-0 mt-0.5">
              <CheckCircle className="w-4 h-4" />
            </div>
            
            {/* Content info */}
            <div className="space-y-0.5 grow pr-1">
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-mono text-[#c5a059] font-semibold uppercase tracking-wider">
                  Compra realizada!
                </span>
                <span className="text-[8px] text-neutral-500 font-mono">
                  {activeNotification.time}
                </span>
              </div>
              <h5 className="text-white text-[11px] font-medium font-sans">
                {activeNotification.name}
              </h5>
              <p className="text-neutral-400 text-[10px] font-light leading-tight">
                Adquiriu a <span className="text-[#c5a059] font-medium">{activeNotification.book}</span>.
              </p>
            </div>

            {/* Manual Dismiss button */}
            <button 
              onClick={() => setActiveNotification(null)}
              className="text-neutral-500 hover:text-neutral-300 transition-colors shrink-0 p-0.5 -mr-1"
            >
              <X className="w-3 h-3" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
