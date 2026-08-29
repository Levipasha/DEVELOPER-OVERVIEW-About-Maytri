import React from 'react';

export default function StructuredData() {
  const schemaData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "RealEstateAgent",
        "@id": "https://www.maytrigroup.in/#organization",
        "name": "Maytri Group",
        "url": "https://www.maytrigroup.in",
        "telephone": "+91-40-24200456",
        "email": "sales@maytrigroup.in",
        "description": "Maytri Group is one of the reputed and veteran real estate firms in Hyderabad with 13+ years of experience, known for superior quality and dependability.",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "4th Floor, Trendz Trinity, Plot No 18, Gafoornagar, Madhapur",
          "addressLocality": "Hyderabad",
          "addressRegion": "Telangana",
          "postalCode": "500081",
          "addressCountry": "IN"
        }
      },
      {
        "@type": "SingleFamilyResidence",
        "@id": "https://www.maytrigroup.in/maytri-ambhuja/#project",
        "name": "Maytri Ambhuja",
        "description": "Exclusive Villa Township in Hyderabad by Maytri Group spanning 55 acres with 90,000 sq.ft clubhouse and 4.5+ acres central landscape.",
        "url": "https://www.maytrigroup.in/maytri-ambhuja",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Survey no:156, ORR Exit-11, Pedda Amberpet",
          "addressLocality": "Hyderabad",
          "addressRegion": "Telangana",
          "postalCode": "501511",
          "addressCountry": "IN"
        },
        "containedInPlace": {
          "@type": "Place",
          "name": "Hyderabad, Telangana"
        },
        "identifier": "P02400007647",
        "additionalProperty": [
          {
            "@type": "PropertyValue",
            "name": "RERA Registration Number",
            "value": "P02400007647"
          },
          {
            "@type": "PropertyValue",
            "name": "Project Area",
            "value": "55 Acres"
          },
          {
            "@type": "PropertyValue",
            "name": "Clubhouse Area",
            "value": "90,000 S.ft"
          },
          {
            "@type": "PropertyValue",
            "name": "Central Landscape",
            "value": "4.5+ Acres"
          },
          {
            "@type": "PropertyValue",
            "name": "Open Space",
            "value": "55%"
          }
        ]
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
    />
  );
}
