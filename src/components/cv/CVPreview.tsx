import React, { useEffect, useRef, useState } from "react";
import type { CVData } from "@/types/cv";
import type { FieldOfInterest } from "@/context/AppContext";
import { getFieldLabels } from "@/types/cv";

interface CVPreviewProps {
  data: CVData;
  field: FieldOfInterest;
  previewRef: React.RefObject<HTMLDivElement>;
}

const A4_WIDTH = 794;
const A4_HEIGHT = 1123;
const MARGIN = 38;

const SectionHeading = ({ children }: { children: React.ReactNode }) => (
  <div className="mt-5 mb-2">
    <h2 style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "#111", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{children}</h2>
    <div style={{ height: 1, marginTop: 4, backgroundColor: "rgba(0,0,0,0.15)" }} />
  </div>
);

const textStyle: React.CSSProperties = {
  wordWrap: "break-word",
  overflowWrap: "break-word",
  wordBreak: "break-word",
  minWidth: 0,
};

const CVPreview = ({ data, field, previewRef }: CVPreviewProps) => {
  const labels = getFieldLabels(field);
  const { header } = data;
  const contentRef = useRef<HTMLDivElement>(null);
  const [pageCount, setPageCount] = useState(1);

  const contactParts = [
    header.phone, header.email, header.linkedin, header.githubOrPortfolio, header.cityCountry,
  ].filter(Boolean);

  const hasSkills = data.skillCategories.some((c) => c.name && c.skills);
  const hasExperience = data.workExperience.some((e) => e.jobTitle || e.company);
  const hasProjects = data.projects.some((p) => p.title);
  const hasEducation = !!(data.education.degree || data.education.institution);
  const hasCertifications = data.certifications.some((c) => c.name);
  const hasAwards = data.awards.some((a) => a.description);

  const usableHeight = A4_HEIGHT - MARGIN * 2;

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    const observer = new ResizeObserver(() => {
      const h = el.scrollHeight;
      setPageCount(Math.max(1, Math.ceil(h / usableHeight)));
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [usableHeight]);

  return (
    <div className="flex flex-col items-center gap-6">
      {/* Hidden full-content div for PDF export */}
      <div style={{ position: "absolute", left: "-9999px", top: 0 }}>
        <div
          ref={previewRef}
          style={{
            width: A4_WIDTH,
            padding: MARGIN,
            backgroundColor: "white",
            color: "#111",
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: 13,
            lineHeight: 1.6,
            ...textStyle,
          }}
        >
          <CVContent
            data={data}
            header={header}
            contactParts={contactParts}
            labels={labels}
            hasSkills={hasSkills}
            hasExperience={hasExperience}
            hasProjects={hasProjects}
            hasEducation={hasEducation}
            hasCertifications={hasCertifications}
            hasAwards={hasAwards}
          />
        </div>
      </div>

      {/* Visible paginated preview */}
      {Array.from({ length: pageCount }, (_, pageIdx) => (
        <div
          key={pageIdx}
          style={{
            width: A4_WIDTH,
            height: A4_HEIGHT,
            backgroundColor: "white",
            overflow: "hidden",
            position: "relative",
            flexShrink: 0,
            borderRadius: 8,
            boxShadow: '0 2px 16px rgba(0,0,0,0.08)',
          }}
        >
          <div
            ref={pageIdx === 0 ? contentRef : undefined}
            style={{
              position: pageIdx === 0 ? "relative" : "absolute",
              top: 0,
              left: 0,
              width: A4_WIDTH,
              padding: MARGIN,
              color: "#111",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: 13,
              lineHeight: 1.6,
              transform: pageIdx > 0 ? `translateY(-${pageIdx * usableHeight}px)` : undefined,
              ...textStyle,
            }}
          >
            <CVContent
              data={data}
              header={header}
              contactParts={contactParts}
              labels={labels}
              hasSkills={hasSkills}
              hasExperience={hasExperience}
              hasProjects={hasProjects}
              hasEducation={hasEducation}
              hasCertifications={hasCertifications}
              hasAwards={hasAwards}
            />
          </div>
        </div>
      ))}
    </div>
  );
};

interface CVContentProps {
  data: CVData;
  header: CVData["header"];
  contactParts: string[];
  labels: ReturnType<typeof getFieldLabels>;
  hasSkills: boolean;
  hasExperience: boolean;
  hasProjects: boolean;
  hasEducation: boolean;
  hasCertifications: boolean;
  hasAwards: boolean;
}

const CVContent = ({
  data, header, contactParts, labels,
  hasSkills, hasExperience, hasProjects, hasEducation, hasCertifications, hasAwards,
}: CVContentProps) => (
  <>
    {/* Header */}
    <div className="text-center mb-1" style={textStyle}>
      <h1 style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.01em", color: "#111", fontFamily: "'Plus Jakarta Sans', sans-serif", ...textStyle }}>
        {header.fullName || "Your Name"}
      </h1>
      {header.roleTitle && (
        <p style={{ fontSize: 13, fontWeight: 600, marginTop: 2, color: "#008751", fontFamily: "'Plus Jakarta Sans', sans-serif", ...textStyle }}>{header.roleTitle}</p>
      )}
      {contactParts.length > 0 && (
        <p style={{ fontSize: 11, marginTop: 6, color: "#888", fontFamily: "'Plus Jakarta Sans', sans-serif", ...textStyle }}>{contactParts.join("  |  ")}</p>
      )}
    </div>

    {/* Summary */}
    {data.summary && (
      <>
        <SectionHeading>Professional Summary</SectionHeading>
        <p style={{ fontSize: 12.5, color: "#444", fontFamily: "'Plus Jakarta Sans', sans-serif", ...textStyle }}>{data.summary}</p>
      </>
    )}

    {/* Skills */}
    {hasSkills && (
      <>
        <SectionHeading>{labels.skillsHeading}</SectionHeading>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4px 24px" }}>
          {data.skillCategories.filter((c) => c.name && c.skills).map((cat, i) => (
            <div key={i} style={{ display: "flex", fontSize: 12, minWidth: 0 }}>
              <span style={{ fontWeight: 600, marginRight: 6, whiteSpace: "nowrap", flexShrink: 0, color: "#333", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{cat.name}:</span>
              <span style={{ color: "#666", fontFamily: "'Plus Jakarta Sans', sans-serif", ...textStyle }}>{cat.skills}</span>
            </div>
          ))}
        </div>
      </>
    )}

    {/* Experience */}
    {hasExperience && (
      <>
        <SectionHeading>{labels.experienceHeading}</SectionHeading>
        {data.workExperience.filter((e) => e.jobTitle || e.company).map((exp, i) => (
          <div key={i} style={{ marginBottom: 12, ...textStyle }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8, minWidth: 0 }}>
              <p style={{ fontSize: 12.5, minWidth: 0, flex: 1, ...textStyle }}>
                <span style={{ fontWeight: 700, color: "#111", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{exp.jobTitle}</span>
                {exp.company && <span style={{ color: "#666", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{" — "}{exp.company}</span>}
                {exp.location && <span style={{ color: "#999", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>, {exp.location}</span>}
              </p>
              {(exp.startDate || exp.endDate) && (
                <span style={{ fontSize: 11, whiteSpace: "nowrap", flexShrink: 0, color: "#999", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  {exp.startDate}{exp.endDate && ` – ${exp.endDate}`}
                </span>
              )}
            </div>
            <ul style={{ listStyleType: "disc", marginLeft: 16, marginTop: 4 }}>
              {exp.achievements.filter(Boolean).map((ach, j) => (
                <li key={j} style={{ fontSize: 12, color: "#444", marginBottom: 2, fontFamily: "'Plus Jakarta Sans', sans-serif", ...textStyle }}>{ach}</li>
              ))}
            </ul>
          </div>
        ))}
      </>
    )}

    {/* Projects */}
    {hasProjects && (
      <>
        <SectionHeading>{labels.projectsHeading}</SectionHeading>
        {data.projects.filter((p) => p.title).map((proj, i) => (
          <div key={i} style={{ marginBottom: 12, ...textStyle }}>
            <p style={{ fontSize: 12.5, ...textStyle }}>
              <span style={{ fontWeight: 700, color: "#111", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{proj.title}</span>
            </p>
            {proj.tools && <p style={{ fontSize: 11, fontStyle: "italic", color: "#999", fontFamily: "'Plus Jakarta Sans', sans-serif", ...textStyle }}>{proj.tools}</p>}
            <ul style={{ listStyleType: "disc", marginLeft: 16, marginTop: 2 }}>
              {proj.description && <li style={{ fontSize: 12, color: "#444", fontFamily: "'Plus Jakarta Sans', sans-serif", ...textStyle }}>{proj.description}</li>}
              {proj.keyResult && <li style={{ fontSize: 12, fontWeight: 500, color: "#444", fontFamily: "'Plus Jakarta Sans', sans-serif", ...textStyle }}>{proj.keyResult}</li>}
            </ul>
          </div>
        ))}
      </>
    )}

    {/* Education */}
    {hasEducation && (
      <>
        <SectionHeading>Education</SectionHeading>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8, minWidth: 0 }}>
          <p style={{ fontSize: 12.5, minWidth: 0, flex: 1, ...textStyle }}>
            <span style={{ fontWeight: 700, color: "#111", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{data.education.degree}</span>
            {data.education.institution && <span style={{ color: "#666", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{" — "}{data.education.institution}</span>}
            {data.education.location && <span style={{ color: "#999", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>, {data.education.location}</span>}
          </p>
          {data.education.graduationYear && (
            <span style={{ fontSize: 11, whiteSpace: "nowrap", flexShrink: 0, color: "#999", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{data.education.graduationYear}</span>
          )}
        </div>
        {data.education.coursework && (
          <p style={{ fontSize: 11, marginTop: 2, color: "#888", fontFamily: "'Plus Jakarta Sans', sans-serif", ...textStyle }}>Relevant Coursework: {data.education.coursework}</p>
        )}
      </>
    )}

    {/* Certifications */}
    {hasCertifications && (
      <>
        <SectionHeading>Certifications</SectionHeading>
        <ul style={{ listStyleType: "disc", marginLeft: 16 }}>
          {data.certifications.filter((c) => c.name).map((cert, i) => (
            <li key={i} style={{ fontSize: 12, color: "#444", marginBottom: 2, fontFamily: "'Plus Jakarta Sans', sans-serif", ...textStyle }}>
              <span style={{ fontWeight: 500 }}>{cert.name}</span>
              {cert.issuingBody && <span style={{ color: "#888" }}> — {cert.issuingBody}</span>}
              {cert.year && <span style={{ color: "#999" }}> ({cert.year})</span>}
            </li>
          ))}
        </ul>
      </>
    )}

    {/* Tools & Technologies */}
    {data.toolsTechnologies && (
      <>
        <SectionHeading>Tools & Technologies</SectionHeading>
        <p style={{ fontSize: 12, color: "#666", fontFamily: "'Plus Jakarta Sans', sans-serif", ...textStyle }}>{data.toolsTechnologies}</p>
      </>
    )}

    {/* Awards */}
    {hasAwards && (
      <>
        <SectionHeading>Awards, Leadership & Memberships</SectionHeading>
        <ul style={{ listStyleType: "disc", marginLeft: 16 }}>
          {data.awards.filter((a) => a.description).map((award, i) => (
            <li key={i} style={{ fontSize: 12, color: "#444", marginBottom: 2, fontFamily: "'Plus Jakarta Sans', sans-serif", ...textStyle }}>
              <span style={{ fontWeight: 500, color: "#888" }}>[{award.type}]</span> {award.description}
            </li>
          ))}
        </ul>
      </>
    )}
  </>
);

export default CVPreview;
