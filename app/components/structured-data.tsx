export default function StructuredData() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Krishnpal Singh Chouhan",
    "jobTitle": "Engineering Manager",
    "description": "Technical leader with 13+ years of experience in full-stack development and AI-driven solutions.",
    "url": "https://krishnpal.com",
    "sameAs": [
      "https://www.linkedin.com/in/krishnpalsinghchouhan",
      "https://github.com/krishnpalchouhan"
    ],
    "workLocation": {
      "@type": "Place",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Pune",
        "addressRegion": "Maharashtra",
        "addressCountry": "India"
      }
    },
    "alumniOf": {
      "@type": "EducationalOrganization",
      "name": "Sanghvi Innovative Academy",
      "location": "Indore, MP"
    },
    "knowsAbout": [
      "Engineering Management",
      "AI System Design",
      "Full Stack Development",
      "TypeScript",
      "JavaScript",
      "React",
      "Angular",
      "Node.js",
      "Python",
      "AWS"
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
