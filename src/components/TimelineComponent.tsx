import React from "react";
import { Timeline } from "@/components/ui/timeline";

export function TimelineComponent() {
  const data = [
    {
      title: "2023–Early 2024",
      subPoint: false,
      company: "PwC India",
      post: "Specialist 3",
      jobrole: "React Developer",
      content: <div>Joined PwC India after completing my B.Tech.</div>,
    },
    {
      title: "",
      subPoint: true,
      content: (
        <div>
          <strong>Frontend performance:</strong> Built responsive React
          applications with reusable components and state management. Applied
          memoization, caching, lazy loading, code splitting, and Next.js SSR,
          reducing load times by up to 70% and initial load time by 40%.
        </div>
      ),
    },
    {
      title: "",
      subPoint: true,
      content: (
        <div>
          <strong>Backend APIs and scale:</strong> Developed Node.js and
          Express.js APIs with MongoDB for multiple front-end applications, and
          scalable microservices handling 10K+ concurrent requests. Secured
          REST APIs with JWT authentication.
        </div>
      ),
    },
    {
      title: "",
      subPoint: true,
      content: (
        <div>
          <strong>Integrations and delivery:</strong> Built real-time chat with
          WebSockets and integrated Chart.js, Recharts, D3.js, Braintree, and
          Cloudinary. Worked with DevOps teams to containerize services with
          Docker and deploy to AWS through GitHub Actions CI/CD.
        </div>
      ),
    },
    {
      title: "2024",
      subPoint: false,
      company: "PwC India",
      post: "Associate",
      jobrole: "Software Developer",
      content: (
        <div>
          Started building Python backend services with FastAPI and exploring
          advanced RAG and agentic retrieval systems.
        </div>
      ),
    },
    {
      title: "",
      subPoint: true,
      content: (
        <div>
          <strong>Python and FastAPI:</strong> Learned to build Python servers
          with FastAPI and applied them to backend APIs and AI workflow
          services.
        </div>
      ),
    },
    {
      title: "",
      subPoint: true,
      content: (
        <div>
          <strong>Advanced RAG:</strong> Built modular retrieval workflows
          exploring vector search, semantic and late chunking, parent-child
          retrieval, reranking, Agentic RAG, Graph RAG, and self-improving RAG.
        </div>
      ),
    },
    {
      title: "",
      subPoint: true,
      content: (
        <div>
          Integrated models through OpenRouter and added PII masking plus
          LangSmith logging and tracing to the retrieval workflows.
        </div>
      ),
    },
    {
      title: "2025",
      subPoint: false,
      company: "PwC India",
      post: "Associate",
      jobrole: "Software Developer",
      content: <div>Applied AI and automation to SAP workflows.</div>,
    },
    {
      title: "",
      subPoint: true,
      content: (
        <div>
          <strong>SAP Configuration Migration Portal:</strong> Developed a
          reusable React microfrontend chatbot with LangChain and LangGraph.
          Structured tools ran Read, Transform, and Write APIs over Excel-based
          configuration data, with human validation checkpoints. Reduced
          migration completion time by 70–80%.
        </div>
      ),
    },
    {
      title: "",
      subPoint: true,
      content: (
        <div>
          <strong>AI Automation Studio:</strong> Built an Electron, React, and
          Python recorder for browser, Windows, and SAP GUI workflows using
          Chrome DevTools Protocol and Windows UI Automation, reducing
          test-script generation effort by about 80%.
        </div>
      ),
    },
    {
      title: "",
      subPoint: true,
      content: (
        <div>
          <strong>Remote execution platform:</strong> Connected a React
          frontend, FastAPI orchestrator, Python live agent, and execution
          engine with REST APIs and secure WebSockets. Verified scripts with
          SHA-256, ran child processes asynchronously, and streamed step-level
          results. The Selenium WebDriver and VBScript-based SAP GUI execution
          flow reduced test-execution effort by about 95%.
        </div>
      ),
    },
    {
      title: "2026",
      subPoint: false,
      company: "PwC India",
      post: "Associate",
      jobrole: "Software Developer",
      content: (
        <div>
          Continued developing AI-powered data and learning products.
        </div>
      ),
    },
    {
      title: "",
      subPoint: true,
      content: (
        <div>
          <strong>Dynamic CART:</strong> Built a JSON-driven React dashboard
          renderer and an AI data pipeline using Python, FastAPI, LangChain, and
          LangGraph. Added validated KPI extraction and dashboard generation,
          reducing manual preparation effort by 70–80%.
        </div>
      ),
    },
    {
      title: "",
      subPoint: true,
      content: (
        <div>
          <strong>AI Engineering Learning and Interview Platform:</strong>
          Designed a supervisor-led multi-agent system for parallel company,
          job, and resume research, plus a stateful interview workflow with
          adaptive follow-ups and explainable evaluation. Defined evaluation
          and LLMOps plans for agent quality, observability, costs, and security
          guardrails.
        </div>
      ),
    },
  ];
  return (
    <div className="relative w-full overflow-clip">
      <Timeline data={data} />
    </div>
  );
}
