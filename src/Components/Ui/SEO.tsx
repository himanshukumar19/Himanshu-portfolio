import { Helmet } from "@dr.pogodin/react-helmet";
import { CODING_PROFILES, SITE_URL, SOCIAL_LINKS } from "../../utils/constants";
import type { SEOProps } from "../../Types";

const DEFAULT_DESCRIPTION =
  "Himanshu Kumar — Full-Stack Developer focused on backend engineering, scalable web applications, and AI-powered products.";

const SEO: React.FC<SEOProps> = ({
  title = "Himanshu Kumar — Full-Stack Developer",
  description = DEFAULT_DESCRIPTION,
  keywords = "Himanshu Kumar, Full-Stack Developer, Backend Engineer, AI/ML Applications, IIIT Dharwad, React, Next.js, Node.js, FastAPI, MongoDB, Portfolio",
  image = "/PfLogo.png",
  url = `${SITE_URL}/`,
  type = "website",
}) => {
  const absoluteImage = image.startsWith("http")
    ? image
    : `${SITE_URL}${image.startsWith("/") ? image : `/${image}`}`;
  const personImage = `${SITE_URL}/PfLogo.png`;
  const twitterCard =
    type === "article" || image !== "/PfLogo.png"
      ? "summary_large_image"
      : "summary";

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Himanshu Kumar",
    jobTitle: "Full-Stack Developer",
    description,
    url: `${SITE_URL}/`,
    image: personImage,
    sameAs: [
      SOCIAL_LINKS.github,
      SOCIAL_LINKS.linkedin,
      SOCIAL_LINKS.twitter,
      CODING_PROFILES.leetcode,
      CODING_PROFILES.geeksforgeeks,
    ],
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: "Indian Institute of Information Technology Dharwad",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Hubballi",
      addressRegion: "Karnataka",
      addressCountry: "India",
    },
    knowsAbout: [
      "Full-Stack Development",
      "Backend Engineering",
      "REST APIs",
      "Socket.IO",
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "FastAPI",
      "MongoDB",
      "ONNX Runtime",
      "LangChain",
      "Qdrant",
    ],
  };

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <link rel="canonical" href={url} />

      <meta property="og:type" content={type} />
      <meta property="og:site_name" content="Himanshu Kumar" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={absoluteImage} />

      <meta name="twitter:card" content={twitterCard} />
      <meta name="twitter:url" content={url} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={absoluteImage} />

      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>
    </Helmet>
  );
};

export default SEO;
