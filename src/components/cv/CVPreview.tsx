import React from "react";
import type { CVData } from "@/types/cv";
import type { FieldOfInterest } from "@/context/AppContext";
import { getFieldLabels } from "@/types/cv";

interface CVPreviewProps {
  data: CVData;
  field: FieldOfInterest;
  previewRef: React.RefObject<HTMLDivElement>;
}

const SectionHeading = ({ children }: { children: React.ReactNode }) => (
  <div className="mt-5 mb-2">
    <h2 className="text-[11px] font-bold uppercase tracking-widest text-foreground">{children}</h2>
    <div className="h-px bg-foreground/30 mt-1" />
  </div>
);

const CVPreview = ({ data, field, previewRef }: CVPreviewProps) => {
  const labels = getFieldLabels(field);
  const { header } = data;

  const contactParts = [
    header.phone,
    header.email,
    header.linkedin,
    header.githubOrPortfolio,
    header.cityCountry,
  ].filter(Boolean);

  const hasSkills = data.skillCategories.some((c) => c.name && c.skills);
  const hasExperience = data.workExperience.some((e) => e.jobTitle || e.company);
  const hasProjects = data.projects.some((p) => p.title);
  const hasEducation = data.education.degree || data.education.institution;
  const hasCertifications = data.certifications.some((c) => c.name);
  const hasAwards = data.awards.some((a) => a.description);

  return (
    <div
      ref={previewRef}
      className="bg-white text-gray-900 p-8 sm:p-10 shadow-lg rounded-lg border border-border/40 text-[13px] leading-relaxed font-['Inter',sans-serif] min-h-[800px]"
      style={{ maxWidth: 720, margin: "0 auto" }}
    >
      {/* Header */}
      <div className="text-center mb-1">
        <h1 className="text-2xl font-bold tracking-tight text-gray-900">{header.fullName || "Your Name"}</h1>
        {header.roleTitle && (
          <p className="text-sm font-medium mt-0.5" style={{ color: "hsl(153,100%,26%)" }}>{header.roleTitle}</p>
        )}
        {contactParts.length > 0 && (
          <p className="text-[11px] text-gray-500 mt-1.5">{contactParts.join("  |  ")}</p>
        )}
      </div>

      {/* Summary */}
      {data.summary && (
        <>
          <SectionHeading>Professional Summary</SectionHeading>
          <p className="text-[12.5px] text-gray-700">{data.summary}</p>
        </>
      )}

      {/* Skills */}
      {hasSkills && (
        <>
          <SectionHeading>{labels.skillsHeading}</SectionHeading>
          <div className="grid grid-cols-2 gap-x-6 gap-y-1">
            {data.skillCategories.filter((c) => c.name && c.skills).map((cat, i) => (
              <div key={i} className="flex text-[12px]">
                <span className="font-semibold text-gray-800 mr-1.5 whitespace-nowrap">{cat.name}:</span>
                <span className="text-gray-600">{cat.skills}</span>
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
            <div key={i} className="mb-3">
              <div className="flex justify-between items-baseline">
                <p className="text-[12.5px]">
                  <span className="font-bold text-gray-900">{exp.jobTitle}</span>
                  {exp.company && <span className="text-gray-600">{" — "}{exp.company}</span>}
                  {exp.location && <span className="text-gray-400">, {exp.location}</span>}
                </p>
                {(exp.startDate || exp.endDate) && (
                  <span className="text-[11px] text-gray-400 whitespace-nowrap ml-3">
                    {exp.startDate}{exp.endDate && ` – ${exp.endDate}`}
                  </span>
                )}
              </div>
              <ul className="list-disc ml-4 mt-1 space-y-0.5">
                {exp.achievements.filter(Boolean).map((ach, j) => (
                  <li key={j} className="text-[12px] text-gray-700">{ach}</li>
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
            <div key={i} className="mb-3">
              <p className="text-[12.5px]">
                <span className="font-bold text-gray-900">{proj.title}</span>
              </p>
              {proj.tools && <p className="text-[11px] text-gray-400 italic">{proj.tools}</p>}
              <ul className="list-disc ml-4 mt-0.5 space-y-0.5">
                {proj.description && <li className="text-[12px] text-gray-700">{proj.description}</li>}
                {proj.keyResult && <li className="text-[12px] text-gray-700 font-medium">{proj.keyResult}</li>}
              </ul>
            </div>
          ))}
        </>
      )}

      {/* Education */}
      {hasEducation && (
        <>
          <SectionHeading>Education</SectionHeading>
          <div className="flex justify-between items-baseline">
            <p className="text-[12.5px]">
              <span className="font-bold text-gray-900">{data.education.degree}</span>
              {data.education.institution && <span className="text-gray-600">{" — "}{data.education.institution}</span>}
              {data.education.location && <span className="text-gray-400">, {data.education.location}</span>}
            </p>
            {data.education.graduationYear && (
              <span className="text-[11px] text-gray-400 ml-3">{data.education.graduationYear}</span>
            )}
          </div>
          {data.education.coursework && (
            <p className="text-[11px] text-gray-500 mt-0.5">Relevant Coursework: {data.education.coursework}</p>
          )}
        </>
      )}

      {/* Certifications */}
      {hasCertifications && (
        <>
          <SectionHeading>Certifications</SectionHeading>
          <ul className="list-disc ml-4 space-y-0.5">
            {data.certifications.filter((c) => c.name).map((cert, i) => (
              <li key={i} className="text-[12px] text-gray-700">
                <span className="font-medium">{cert.name}</span>
                {cert.issuingBody && <span className="text-gray-500"> — {cert.issuingBody}</span>}
                {cert.year && <span className="text-gray-400"> ({cert.year})</span>}
              </li>
            ))}
          </ul>
        </>
      )}

      {/* Tools & Technologies */}
      {data.toolsTechnologies && (
        <>
          <SectionHeading>Tools & Technologies</SectionHeading>
          <p className="text-[12px] text-gray-600">{data.toolsTechnologies}</p>
        </>
      )}

      {/* Awards */}
      {hasAwards && (
        <>
          <SectionHeading>Awards, Leadership & Memberships</SectionHeading>
          <ul className="list-disc ml-4 space-y-0.5">
            {data.awards.filter((a) => a.description).map((award, i) => (
              <li key={i} className="text-[12px] text-gray-700">
                <span className="font-medium text-gray-500">[{award.type}]</span> {award.description}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
};

export default CVPreview;
