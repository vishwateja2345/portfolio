const oracle = "https://catalog-education.oracle.com/ords/certview/sharebadge?id=";

export const certifications = [
  {
    id: "az-900",
    code: "AZ-900",
    issuer: "Microsoft",
    name: "Microsoft Certified: Azure Fundamentals (AZ-900)",
    url: "https://learn.microsoft.com/api/credentials/share/en-gb/VishwatejaGangishetty-7221/DF6D32BCB6A9C2CC",
  },
  {
    id: "ai-200",
    code: "AI-200",
    issuer: "Microsoft",
    name: "Microsoft Certified: Azure AI Cloud Developer Associate (AI-200)",
    url: "https://learn.microsoft.com/api/credentials/share/en-us/VishwatejaGangishetty-7221/26DDAAEC52B4EDA6",
  },
  {
    id: "csa",
    code: "CSA",
    issuer: "ServiceNow",
    name: "ServiceNow Certified System Administrator (CSA)",
    url: "https://www.credly.com/badges/4a9398a4-65a8-4bc1-9c6f-62d29809a8df/linked_in_profile",
  },
  {
    id: "cad",
    code: "CAD",
    issuer: "ServiceNow",
    name: "ServiceNow Certified Application Developer (CAD)",
    url: "https://www.credly.com/badges/69337783-c86b-408f-a366-3f6026fddf2e/linked_in_profile",
  },
  {
    id: "cis-df",
    code: "CIS-DF",
    issuer: "ServiceNow",
    name: "ServiceNow Certified Implementation Specialist – Data Foundations (CMDB and CSDM) (CIS-DF)",
    url: "https://www.credly.com/badges/8c2d7851-32bb-432e-a416-45d6183bff11/linked_in_profile",
  },
  {
    id: "cis-itsm",
    code: "CIS-ITSM",
    issuer: "ServiceNow",
    name: "ServiceNow Certified Implementation Specialist – IT Service Management (CIS-ITSM)",
    url: "https://www.credly.com/badges/faabbf7e-b770-46fd-a6fa-45c2d95d29d5/linked_in_profile",
  },
  {
    id: "oci-foundations",
    code: "OCI Foundations",
    issuer: "Oracle",
    name: "Oracle Cloud Infrastructure 2025 Certified Foundations Associate",
    url: `${oracle}932E433E8F6808115D8469709C12D686C165FA5F319D908619F956002C0261E6`,
  },
  {
    id: "oci-ai-foundations",
    code: "OCI AI Foundations",
    issuer: "Oracle",
    name: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
    url: `${oracle}ED38F0B156F67CD7151407B2A8334883DD3C9877A86202DD7A08E9A365286ACA`,
  },
].map((cert) => ({ ...cert, image: `/assets/certs/${cert.id}.webp` }));

export const issuers = ["All", ...new Set(certifications.map((c) => c.issuer))];

export const issuerColors = {
  Microsoft: "#3d9bff",
  ServiceNow: "#57db96",
  Oracle: "#f0785a",
};
