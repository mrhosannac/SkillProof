import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";

const SITE_URL = "https://skillproof-intl.lovable.app";

type Meta = { title: string; description: string };

const routeMeta: Record<string, Meta> = {
  "/": {
    title: "SkillProof — Turn Your Skills Into Opportunities",
    description:
      "SkillProof helps students and graduates assess their skills, close their gaps, and land jobs — powered by AI.",
  },
  "/login": {
    title: "Log In | SkillProof",
    description: "Log in to SkillProof to continue your skills assessment, CV and interview practice.",
  },
  "/signup": {
    title: "Create Your Free Account | SkillProof",
    description: "Sign up free to assess your skills, get a gap report, build a CV and practise interviews.",
  },
  "/onboarding": {
    title: "Onboarding — Tell Us About Your Skills | SkillProof",
    description: "Share your field, specialty and top skills so SkillProof can personalise your assessment.",
  },
  "/quiz": {
    title: "AI Skills Quiz | SkillProof",
    description: "Take a personalised AI-generated quiz built from your own skills and specialty.",
  },
  "/results": {
    title: "Your Skill Gap Report | SkillProof",
    description: "See your skill score, gap analysis and a learning roadmap with free course recommendations.",
  },
  "/cv": {
    title: "AI CV Generator — ATS-Friendly CV Builder | SkillProof",
    description:
      "Build a professional, ATS-friendly CV that adapts to your field, with live preview and PDF download.",
  },
  "/interview": {
    title: "AI Mock Interview Practice | SkillProof",
    description: "Practise with an AI recruiter and get instant feedback on every answer.",
  },
  "/reviews": {
    title: "Reviews & Ratings | SkillProof",
    description: "Read real reviews from SkillProof users and share your own experience with a star rating.",
  },
  "/dashboard": {
    title: "Your Career Dashboard | SkillProof",
    description: "Track your readiness score, skill progress, streaks and achievements in one place.",
  },
};

const fallback: Meta = {
  title: "Page Not Found | SkillProof",
  description: "The page you are looking for does not exist on SkillProof.",
};

const RouteMeta = () => {
  const { pathname } = useLocation();
  const meta = routeMeta[pathname] ?? fallback;
  const url = `${SITE_URL}${pathname === "/" ? "/" : pathname}`;
  const indexable = pathname in routeMeta;

  return (
    <Helmet>
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={meta.title} />
      <meta property="og:description" content={meta.description} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content="website" />
      <meta name="twitter:title" content={meta.title} />
      <meta name="twitter:description" content={meta.description} />
      {!indexable && <meta name="robots" content="noindex" />}
    </Helmet>
  );
};

export default RouteMeta;
