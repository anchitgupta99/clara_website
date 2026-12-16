import "./sections.css";
import Hero from "@/components/sections/hero/App.jsx";
import "@/components/sections/hero/style.css";
import ClientLogos from "@/components/sections/client-logos/App.jsx";
import "@/components/sections/client-logos/style.css";
import Statement from "@/components/sections/statement/App.jsx";
import "@/components/sections/statement/style.css";
import EveryTeam from "@/components/sections/every-team/App.jsx";
import "@/components/sections/every-team/style.css";
import OutboundEngagement from "@/components/sections/outbound-engagement/App.jsx";
import "@/components/sections/outbound-engagement/style.css";
import VoiceInfrastructure from "@/components/sections/voice-infrastructure/App.jsx";
import "@/components/sections/voice-infrastructure/style.css";
import HowWeWorkSteps from "@/components/sections/how-we-work-steps/App.jsx";
import "@/components/sections/how-we-work-steps/style.css";
import UseCasesShowcase from "@/components/sections/use-cases-showcase/App.jsx";
import "@/components/sections/use-cases-showcase/style.css";
import Faq from "@/components/sections/faq/App.jsx";
import "@/components/sections/faq/style.css";
import ClaraAtScale from "@/components/sections/clara-at-scale/App.jsx";
import "@/components/sections/clara-at-scale/style.css";
import ConversationDesign from "@/components/sections/conversation-design/App.jsx";
import "@/components/sections/conversation-design/style.css";
import StartCta from "@/components/sections/start-cta/App.jsx";
import "@/components/sections/start-cta/style.css";
import Claralens from "@/components/sections/claralens/App.jsx";
import "@/components/sections/claralens/style.css";
import AiAgents from "@/components/sections/ai-agents/App.jsx";
import "@/components/sections/ai-agents/style.css";
import ClaraInAction from "@/components/sections/clara-in-action/App.jsx";
import "@/components/sections/clara-in-action/style.css";
import ReliabilityAndCompliance from "@/components/sections/reliability-and-compliance/App.jsx";
import "@/components/sections/reliability-and-compliance/style.css";
import Integrations from "@/components/sections/integrations/App.jsx";
import "@/components/sections/integrations/style.css";
import ClosingCta from "@/components/sections/closing-cta/App.jsx";
import "@/components/sections/closing-cta/style.css";
import Footer from "@/components/sections/footer/App.jsx";
import "@/components/sections/footer/style.css";

export default function Home() {
  return (
    <>
      <div className="section-root hero-root">
        <Hero />
      </div>
      <div className="section-root client-logos-root">
        <ClientLogos />
      </div>
      <div className="section-root statement-root">
        <Statement />
      </div>
      <div className="section-root every-team-root">
        <EveryTeam />
      </div>
      <div className="section-root outbound-engagement-root">
        <OutboundEngagement />
      </div>
      <div className="section-root voice-infrastructure-root">
        <VoiceInfrastructure />
      </div>
      <div className="section-root how-we-work-steps-root">
        <HowWeWorkSteps />
      </div>
      <div className="section-root use-cases-showcase-root">
        <UseCasesShowcase />
      </div>
      <div className="section-root faq-root">
        <Faq />
      </div>
      <div className="section-root clara-at-scale-root">
        <ClaraAtScale />
      </div>
      <div className="section-root conversation-design-root">
        <ConversationDesign />
      </div>
      <div className="section-root start-cta-root">
        <StartCta />
      </div>
      <div className="section-root claralens-root">
        <Claralens />
      </div>
      <div className="section-root ai-agents-root">
        <AiAgents />
      </div>
      <div className="section-root clara-in-action-root">
        <ClaraInAction />
      </div>
      <div className="section-root reliability-and-compliance-root">
        <ReliabilityAndCompliance />
      </div>
      <div className="section-root integrations-root">
        <Integrations />
      </div>
      <div className="section-root closing-cta-root">
        <ClosingCta />
      </div>
      <div className="section-root footer-root">
        <Footer />
      </div>
    </>
  );
}
