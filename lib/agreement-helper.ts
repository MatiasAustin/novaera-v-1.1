import { OnboardingSubmission, OnboardingAgreementConfig } from "./types";

export const DEFAULT_EXCHANGE_RATE = 13900;
export const DEFAULT_DEV_FEE_IDR = 20000000;
export const DEFAULT_MAINT_STANDARD_IDR = 3000000;
export const DEFAULT_MAINT_DISCOUNT_IDR = 1500000;
export const DEFAULT_COMPLIMENTARY_MONTHS = 3;

export function formatIDR(amount?: number): string {
  if (amount === undefined || amount === null || isNaN(amount)) return "IDR 0";
  return `IDR ${Number(amount).toLocaleString("en-US")}`;
}

export function formatSGD(amount?: number): string {
  if (amount === undefined || amount === null || isNaN(amount)) return "SGD 0";
  return `SGD ${Number(amount).toLocaleString("en-US")}`;
}

export function resolveAgreementConfig(
  sub: OnboardingSubmission,
  overrides?: Partial<OnboardingAgreementConfig>
): OnboardingAgreementConfig {
  const existing = sub.agreementConfig || {};
  const answers = sub.answers || ({} as any);

  const clientBrand =
    overrides?.clientBrand ||
    existing.clientBrand ||
    sub.company ||
    answers.businessName ||
    sub.clientName ||
    "Dearlencia";

  const clientLocation =
    overrides?.clientLocation ||
    existing.clientLocation ||
    [answers.businessCity, answers.businessCountry].filter(Boolean).join(", ") ||
    answers.targetLocations?.[0] ||
    "Singapore";

  const clientContactName =
    overrides?.clientContactName ||
    existing.clientContactName ||
    sub.clientName ||
    answers.primaryContactName ||
    "Authorized Representative";

  const clientEmail =
    overrides?.clientEmail ||
    existing.clientEmail ||
    sub.email ||
    answers.businessEmail ||
    "";

  const clientPhone =
    overrides?.clientPhone ||
    existing.clientPhone ||
    sub.phone ||
    answers.businessPhone ||
    "";

  const projectType =
    overrides?.projectType ||
    existing.projectType ||
    sub.service ||
    "New E-commerce Website";

  const currentWebsite =
    overrides?.currentWebsite ||
    existing.currentWebsite ||
    answers.currentWebsiteUrl ||
    "None";

  const referenceWebsite =
    overrides?.referenceWebsite ||
    existing.referenceWebsite ||
    answers.benchmarkWebsites ||
    answers.designReferences?.[0] ||
    answers.competitors?.[0]?.url ||
    "ezie.me";

  const primaryGoal =
    overrides?.primaryGoal ||
    existing.primaryGoal ||
    (Array.isArray(answers.primaryGoals) && answers.primaryGoals.length > 0
      ? answers.primaryGoals.join(". ")
      : answers.primaryGoalOther ||
        answers.businessDescription ||
        "Build a premium, aesthetic, and conversion-focused e-commerce website designed to support product discovery and purchases.");

  const targetAudience =
    overrides?.targetAudience ||
    existing.targetAudience ||
    answers.primaryCustomer ||
    "Women aged approximately 22–50 who value aesthetic, practicality, and quality.";

  const brandDirection =
    overrides?.brandDirection ||
    existing.brandDirection ||
    (Array.isArray(answers.brandPersonality) && answers.brandPersonality.length > 0
      ? answers.brandPersonality
      : ["Effortless", "Timeless", "Premium", "Aesthetic", "Practical"]);

  const visualStandards =
    overrides?.visualStandards ||
    existing.visualStandards ||
    (answers.avoidStyles
      ? [
          "Clean and refined aesthetic",
          `No neon colors — ${answers.avoidStyles}`,
          "Strong emphasis on product presentation and usability"
        ]
      : [
          "Clean and refined aesthetic",
          "No neon colors — restrained neutral palette",
          "Strong emphasis on product presentation and usability"
        ]);

  const features =
    overrides?.features ||
    existing.features ||
    (Array.isArray(answers.features) && answers.features.length > 0
      ? answers.features
      : [
          "E-commerce Functionality",
          "Product Catalogue",
          "Online Payment Integration",
          "Shipping Configuration",
          "Analytics & Tracking",
          "Social Media Integration",
          "Newsletter / Email Functionality",
          "Customer Account Functionality",
          "Product & Content Management"
        ]);

  const exchangeRate =
    overrides?.exchangeRate ??
    existing.exchangeRate ??
    DEFAULT_EXCHANGE_RATE;

  const developmentFeeIdr =
    overrides?.developmentFeeIdr ??
    existing.developmentFeeIdr ??
    DEFAULT_DEV_FEE_IDR;

  const developmentFeeSgd =
    overrides?.developmentFeeSgd ??
    existing.developmentFeeSgd ??
    Math.round(developmentFeeIdr / (exchangeRate || DEFAULT_EXCHANGE_RATE));

  const maintenanceFeeStandardIdr =
    overrides?.maintenanceFeeStandardIdr ??
    existing.maintenanceFeeStandardIdr ??
    DEFAULT_MAINT_STANDARD_IDR;

  const maintenanceFeeDiscountIdr =
    overrides?.maintenanceFeeDiscountIdr ??
    existing.maintenanceFeeDiscountIdr ??
    DEFAULT_MAINT_DISCOUNT_IDR;

  const maintenanceFeeDiscountSgd =
    overrides?.maintenanceFeeDiscountSgd ??
    existing.maintenanceFeeDiscountSgd ??
    Math.round(maintenanceFeeDiscountIdr / (exchangeRate || DEFAULT_EXCHANGE_RATE));

  const complimentaryMonths =
    overrides?.complimentaryMonths ??
    existing.complimentaryMonths ??
    DEFAULT_COMPLIMENTARY_MONTHS;

  const targetLaunchDate =
    overrides?.targetLaunchDate ||
    existing.targetLaunchDate ||
    answers.desiredLaunchDate ||
    "First week of November";

  const cleanSlug = (clientBrand || "CLIENT")
    .replace(/[^a-zA-Z0-9]/g, "")
    .toUpperCase()
    .slice(0, 4) || "CLNT";

  const docRef =
    overrides?.docRef ||
    existing.docRef ||
    `NE-OB-${new Date().getFullYear()}-${cleanSlug}`;

  return {
    docRef,
    developmentFeeIdr,
    developmentFeeSgd,
    exchangeRate,
    maintenanceFeeStandardIdr,
    maintenanceFeeDiscountIdr,
    maintenanceFeeDiscountSgd,
    complimentaryMonths,
    targetLaunchDate,
    referenceWebsite,
    brandDirection,
    visualStandards,
    features,
    clientBrand,
    clientLocation,
    clientContactName,
    clientEmail,
    clientPhone,
    currentWebsite,
    primaryGoal,
    targetAudience,
    projectType,
    notes: overrides?.notes ?? existing.notes ?? "",
    updatedAt: new Date().toISOString()
  };
}

export function generateAgreementHTML(
  config: OnboardingAgreementConfig,
  logoSrc: string = "/FAVICON-1.png"
): string {
  const devFeeIdrStr = formatIDR(config.developmentFeeIdr);
  const devFeeSgdStr = formatSGD(config.developmentFeeSgd);
  const maintStandardStr = formatIDR(config.maintenanceFeeStandardIdr);
  const maintDiscountStr = formatIDR(config.maintenanceFeeDiscountIdr);
  const maintDiscountSgdStr = formatSGD(config.maintenanceFeeDiscountSgd);
  const maintStandardSgd = Math.round((config.maintenanceFeeStandardIdr || 3000000) / (config.exchangeRate || 13900));

  const brandTags = (config.brandDirection || [])
    .map(
      (tag) =>
        `<span class="pill ${tag.toLowerCase() === "premium" ? "pill-coral" : "pill-dark"}">${tag}</span>`
    )
    .join(" ");

  const visualItems = (config.visualStandards || [])
    .map(
      (item) =>
        `<li style="display: flex; align-items: center; gap: 5px;"><span class="check-icon">✓</span> ${item}</li>`
    )
    .join("\n");

  const featureItems = (config.features || [])
    .map((feat) => {
      const isSpan = feat.toLowerCase().includes("management") || feat.toLowerCase().includes("content");
      return `
      <div class="scope-item" ${isSpan ? 'style="grid-column: span 2;"' : ""}>
        <span class="check-icon">✓</span>
        <div><strong>${feat}:</strong> Configured according to approved project specifications.</div>
      </div>`;
    })
    .join("\n");

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>NOVAERA — Client Onboarding & Terms (${config.clientBrand})</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800;900&display=swap" rel="stylesheet">

<style>
  @page {
    size: A4;
    margin: 0;
  }

  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }

  body {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
    color: #0F172A;
    background-color: #E2E8F0;
    line-height: 1.48;
    font-size: 11px;
  }

  .page {
    width: 210mm;
    height: 297mm;
    max-height: 297mm;
    padding: 15mm 18mm 13mm 18mm;
    margin: 0 auto 20px auto;
    background: #FFFFFF;
    position: relative;
    page-break-after: always;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    box-shadow: 0 4px 24px rgba(0,0,0,0.08);
  }

  @media print {
    body {
      background: transparent;
    }
    .page {
      margin: 0;
      box-shadow: none;
      page-break-after: always;
      height: 297mm;
      max-height: 297mm;
    }
  }

  .font-display { font-family: 'Plus Jakarta Sans', sans-serif; }
  .font-mono { font-family: 'JetBrains Mono', monospace; }
  .font-body { font-family: 'Inter', sans-serif; }

  .top-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-bottom: 10px;
    border-bottom: 1px solid #E2E8F0;
    margin-bottom: 14px;
  }
  .brand-group {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .logo-img {
    width: 25px;
    height: 25px;
    object-fit: contain;
  }
  .brand-name {
    font-family: 'Plus Jakarta Sans', sans-serif;
    font-weight: 800;
    font-size: 16.5px;
    letter-spacing: 0.12em;
    color: #0A0A0A;
  }
  .brand-tag {
    font-family: 'JetBrains Mono', monospace;
    font-size: 8.5px;
    font-weight: 700;
    letter-spacing: 0.18em;
    color: #F26A55;
    text-transform: uppercase;
    padding-left: 10px;
    border-left: 1px solid #CBD5E1;
  }
  .doc-meta { text-align: right; }
  .doc-ref {
    font-family: 'JetBrains Mono', monospace;
    font-size: 8.5px;
    font-weight: 600;
    color: #64748B;
    letter-spacing: 0.05em;
  }
  .doc-client-tag {
    display: inline-block;
    background: #FFF1EE;
    color: #F26A55;
    border: 1px solid rgba(242, 106, 85, 0.25);
    font-family: 'JetBrains Mono', monospace;
    font-size: 8px;
    font-weight: 700;
    letter-spacing: 0.08em;
    padding: 2px 7px;
    border-radius: 4px;
    margin-top: 2px;
    text-transform: uppercase;
  }

  .page-footer {
    padding-top: 10px;
    border-top: 1px solid #E2E8F0;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-family: 'JetBrains Mono', monospace;
    font-size: 8px;
    color: #94A3B8;
    text-transform: uppercase;
    letter-spacing: 0.08em;
  }
  .page-footer .page-number { color: #0A0A0A; font-weight: 700; }

  .section-header {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 8px;
  }
  .section-num {
    font-family: 'JetBrains Mono', monospace;
    font-size: 9px;
    font-weight: 700;
    color: #F26A55;
    background: #FFF1EE;
    border: 1px solid rgba(242, 106, 85, 0.25);
    padding: 1.5px 6px;
    border-radius: 4px;
    letter-spacing: 0.04em;
  }
  .section-title {
    font-family: 'Plus Jakarta Sans', sans-serif;
    font-weight: 800;
    font-size: 12.5px;
    letter-spacing: 0.03em;
    color: #0A0A0A;
    text-transform: uppercase;
  }
  .section-line {
    flex: 1;
    height: 1px;
    background: #E2E8F0;
  }

  .card {
    background: #FFFFFF;
    border: 1px solid #E2E8F0;
    border-radius: 8px;
    padding: 11px 14px;
  }
  .card-light {
    background: #F8FAFC;
    border: 1px solid #E2E8F0;
    border-radius: 8px;
    padding: 11px 14px;
  }
  .card-coral {
    background: #FFF9F8;
    border: 1px solid rgba(242, 106, 85, 0.25);
    border-radius: 8px;
    padding: 11px 14px;
  }
  .card-dark {
    background: #0A0A0A;
    color: #FFFFFF;
    border-radius: 8px;
    padding: 12px 16px;
  }

  .grid-2 {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }
  .grid-4 {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr 1fr;
    gap: 8px;
  }
  .grid-info {
    display: grid;
    grid-template-columns: 115px 1fr;
    gap: 5px 12px;
    align-items: baseline;
    font-size: 10.5px;
  }
  .info-label {
    font-family: 'JetBrains Mono', monospace;
    font-size: 9px;
    font-weight: 600;
    color: #64748B;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }
  .info-value { color: #0A0A0A; font-weight: 500; }

  .pill-group { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 4px; }
  .pill {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    background: #F1F5F9;
    color: #334155;
    border: 1px solid #CBD5E1;
    font-family: 'JetBrains Mono', monospace;
    font-size: 8.5px;
    font-weight: 600;
    padding: 2.5px 8px;
    border-radius: 999px;
    text-transform: uppercase;
    letter-spacing: 0.03em;
  }
  .pill-coral { background: #FFF1EE; color: #F26A55; border-color: rgba(242, 106, 85, 0.3); }
  .pill-dark { background: #0A0A0A; color: #FFFFFF; border-color: #0A0A0A; }

  .check-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 13px;
    height: 13px;
    border-radius: 50%;
    background: #FFF1EE;
    color: #F26A55;
    font-size: 8px;
    font-weight: bold;
    flex-shrink: 0;
    margin-top: 1px;
  }

  .notice-box {
    border-left: 3px solid #F26A55;
    background: #FFF9F8;
    padding: 9px 13px;
    border-radius: 0 6px 6px 0;
    font-size: 9.5px;
    color: #4A2821;
    line-height: 1.45;
  }

  .fee-card {
    background: linear-gradient(135deg, #0A0A0A 0%, #171717 100%);
    color: #FFFFFF;
    border-radius: 8px;
    padding: 13px 18px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .fee-left .fee-label {
    font-family: 'JetBrains Mono', monospace;
    font-size: 8.5px;
    font-weight: 600;
    letter-spacing: 0.14em;
    color: #F26A55;
    text-transform: uppercase;
  }
  .fee-left .fee-amount {
    font-family: 'Plus Jakarta Sans', sans-serif;
    font-size: 23px;
    font-weight: 800;
    letter-spacing: -0.02em;
    color: #FFFFFF;
    margin-top: 2px;
  }
  .fee-right {
    text-align: right;
    border-left: 1px solid rgba(255,255,255,0.15);
    padding-left: 18px;
  }
  .fee-right .fee-sgd {
    font-family: 'Plus Jakarta Sans', sans-serif;
    font-size: 16.5px;
    font-weight: 700;
    color: #F26A55;
  }
  .fee-right .fee-rate {
    font-family: 'JetBrains Mono', monospace;
    font-size: 8px;
    color: #94A3B8;
    margin-top: 2px;
  }

  .scope-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px 14px;
  }
  .scope-item {
    display: flex;
    align-items: flex-start;
    gap: 7px;
    font-size: 10px;
    color: #1E293B;
  }

  .sign-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 14px;
  }
  .sign-box {
    border: 1px dashed #CBD5E1;
    background: #FAFBFD;
    border-radius: 8px;
    padding: 11px 14px;
  }
  .sign-header {
    font-family: 'JetBrains Mono', monospace;
    font-size: 8.5px;
    font-weight: 700;
    letter-spacing: 0.08em;
    color: #64748B;
    text-transform: uppercase;
    margin-bottom: 7px;
  }
  .sign-line {
    margin-top: 20px;
    border-bottom: 1px solid #94A3B8;
    padding-bottom: 2px;
    font-size: 9.5px;
    color: #0A0A0A;
    font-weight: 600;
  }
  .sign-meta {
    font-family: 'JetBrains Mono', monospace;
    font-size: 8px;
    color: #64748B;
    margin-top: 4px;
  }
</style>
</head>
<body>

<!-- PAGE 1 -->
<div class="page" id="page-1">
  <div>
    <div class="top-bar">
      <div class="brand-group">
        <img class="logo-img" src="${logoSrc}" alt="NOVAERA">
        <span class="brand-name">NOVAERA</span>
        <span class="brand-tag">DIGITAL INFRASTRUCTURE</span>
      </div>
      <div class="doc-meta">
        <div class="doc-ref">REF: ${config.docRef}</div>
        <div class="doc-client-tag">CLIENT: ${config.clientBrand?.toUpperCase()} (${config.clientLocation?.toUpperCase()})</div>
      </div>
    </div>

    <div style="margin-bottom: 12px;">
      <div style="display: flex; align-items: center; gap: 6px; margin-bottom: 4px;">
        <span style="width: 6px; height: 6px; background: #F26A55; border-radius: 50%;"></span>
        <span class="font-mono" style="font-size: 8.5px; font-weight: 700; letter-spacing: 0.18em; color: #F26A55; text-transform: uppercase;">
          WEBSITE PROJECT — CLIENT ONBOARDING & TERMS
        </span>
      </div>
      <h1 class="font-display" style="font-size: 21px; font-weight: 800; color: #0A0A0A; letter-spacing: -0.01em; line-height: 1.15;">
        Website Project — Client Onboarding & Terms
      </h1>
      <p style="font-size: 10px; color: #475569; margin-top: 4px; line-height: 1.45;">
        Thank you for choosing <strong>NOVAERA</strong> for your website project. This document outlines the project scope, pricing, working process, responsibilities, and terms related to your website development.
      </p>
    </div>

    <div class="notice-box" style="margin-bottom: 12px;">
      <div class="font-mono" style="font-weight: 700; font-size: 8.5px; letter-spacing: 0.08em; color: #F26A55; margin-bottom: 2px;">
        MANDATORY CLIENT CONFIRMATION NOTICE
      </div>
      Please review the information below carefully. By replying <strong>“AGREE”</strong> in the project chat, you confirm that you understand and accept these terms and that NOVAERA may proceed with the project and payment process.
    </div>

    <div style="margin-bottom: 12px;">
      <div class="section-header">
        <span class="section-num">01</span>
        <span class="section-title">Project Information</span>
        <div class="section-line"></div>
      </div>

      <div class="grid-2" style="margin-bottom: 10px;">
        <div class="card-light">
          <div class="font-mono" style="font-size: 8.5px; font-weight: 700; color: #0A0A0A; letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 8px; display: flex; justify-content: space-between; align-items: center;">
            <span>PROJECT PARAMETERS</span>
            <span class="pill pill-coral" style="padding: 1.5px 6px; font-size: 7.5px;">ACTIVE BUILD</span>
          </div>
          <div class="grid-info">
            <div class="info-label">Client / Brand</div>
            <div class="info-value"><strong>${config.clientBrand}</strong></div>

            <div class="info-label">Location</div>
            <div class="info-value">${config.clientLocation}</div>

            <div class="info-label">Project Type</div>
            <div class="info-value">${config.projectType}</div>

            <div class="info-label">Current Site</div>
            <div class="info-value">${config.currentWebsite || "None"}</div>

            <div class="info-label">Reference Site</div>
            <div class="info-value" style="font-family: 'JetBrains Mono', monospace; color: #F26A55; font-weight: 600;">${config.referenceWebsite || "ezie.me"}</div>
          </div>
        </div>

        <div class="card-light">
          <div class="font-mono" style="font-size: 8.5px; font-weight: 700; color: #0A0A0A; letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 8px;">
            PRIMARY GOAL & TARGET AUDIENCE
          </div>
          <div style="margin-bottom: 6px;">
            <div class="info-label" style="margin-bottom: 2px;">Primary Goal</div>
            <div style="font-size: 10px; color: #1E293B; line-height: 1.35;">
              ${config.primaryGoal}
            </div>
          </div>
          <div>
            <div class="info-label" style="margin-bottom: 2px;">Target Audience</div>
            <div style="font-size: 10px; color: #1E293B; line-height: 1.35;">
              ${config.targetAudience}
            </div>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="font-mono" style="font-size: 8.5px; font-weight: 700; color: #0A0A0A; letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 6px;">
          BRAND & VISUAL DIRECTION SPECIFICATION
        </div>
        <div class="grid-2">
          <div>
            <div class="info-label" style="margin-bottom: 3px;">Brand Direction Attributes</div>
            <div class="pill-group">
              ${brandTags}
            </div>
          </div>
          <div>
            <div class="info-label" style="margin-bottom: 3px;">Visual Direction Standards</div>
            <ul style="list-style: none; font-size: 9.5px; color: #334155; display: flex; flex-direction: column; gap: 2.5px;">
              ${visualItems}
            </ul>
          </div>
        </div>
      </div>
    </div>

    <div>
      <div class="section-header">
        <span class="section-num">02</span>
        <span class="section-title">Website Development Fee</span>
        <div class="section-line"></div>
      </div>

      <div class="fee-card" style="margin-bottom: 8px;">
        <div class="fee-left" style="width: 100%;">
          <div class="fee-label">Agreed Development Investment</div>
          <div class="fee-amount">${devFeeIdrStr}</div>
          <div style="font-size: 9px; color: #CBD5E1; margin-top: 2px;">
            Covers the agreed website design & development scope outlined in this document and approved project scope.
          </div>
        </div>
      </div>

      <div style="font-size: 9px; color: #64748B; line-height: 1.42; background: #F8FAFC; padding: 7px 12px; border-radius: 6px; border: 1px solid #E2E8F0;">
        The development fee covers the agreed website design and development scope outlined in this document and the approved project scope. The development fee does not include recurring operational costs such as domain, hosting, maintenance, third-party subscriptions, payment gateway fees, or other external services unless explicitly stated otherwise.
      </div>
    </div>
  </div>

  <div class="page-footer">
    <span>NOVAERA • PREMIUM REVENUE GROWTH SYSTEMS & DIGITAL INFRASTRUCTURE</span>
    <span>CONFIDENTIAL & PROPRIETARY</span>
    <span class="page-number">PAGE 1 OF 4</span>
  </div>
</div>

<!-- PAGE 2 -->
<div class="page" id="page-2">
  <div>
    <div class="top-bar">
      <div class="brand-group">
        <img class="logo-img" src="${logoSrc}" alt="NOVAERA">
        <span class="brand-name">NOVAERA</span>
        <span class="brand-tag">DIGITAL INFRASTRUCTURE</span>
      </div>
      <div class="doc-meta">
        <div class="doc-ref">REF: ${config.docRef}</div>
        <div class="doc-client-tag">CLIENT: ${config.clientBrand?.toUpperCase()} (${config.clientLocation?.toUpperCase()})</div>
      </div>
    </div>

    <div style="margin-bottom: 12px;">
      <div class="section-header">
        <span class="section-num">03</span>
        <span class="section-title">Website Scope & Core Architecture</span>
        <div class="section-line"></div>
      </div>

      <div class="card-light">
        <p style="font-size: 9.5px; color: #475569; margin-bottom: 9px;">
          The website will be developed based on the agreed project scope and information provided during onboarding. Potential website functionality includes:
        </p>
        <div class="scope-grid">
          ${featureItems}
        </div>
        <div style="font-size: 8.5px; color: #64748B; margin-top: 9px; border-top: 1px solid #E2E8F0; padding-top: 6px; line-height: 1.4;">
          The exact pages, features, integrations, and functionality will follow the agreed project scope. Any functionality requested after the project scope has been approved may be treated as additional work and quoted separately.
        </div>
      </div>
    </div>

    <div style="margin-bottom: 12px;">
      <div class="section-header">
        <span class="section-num">04</span>
        <span class="section-title">Client Responsibilities & Asset Checklist</span>
        <div class="section-line"></div>
      </div>

      <div class="card">
        <p style="font-size: 9.5px; color: #475569; margin-bottom: 7px;">
          The client is responsible for providing the information and assets required to complete the website, including where applicable:
        </p>
        <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 5px 10px; font-size: 9px; color: #1E293B;">
          <div style="display: flex; align-items: center; gap: 5px;">• Brand information</div>
          <div style="display: flex; align-items: center; gap: 5px;">• Product images</div>
          <div style="display: flex; align-items: center; gap: 5px;">• Business contact details</div>
          <div style="display: flex; align-items: center; gap: 5px;">• Product information</div>
          <div style="display: flex; align-items: center; gap: 5px;">• Logo & brand assets</div>
          <div style="display: flex; align-items: center; gap: 5px;">• Social media links</div>
          <div style="display: flex; align-items: center; gap: 5px;">• Product names & descriptions</div>
          <div style="display: flex; align-items: center; gap: 5px;">• Shipping information</div>
          <div style="display: flex; align-items: center; gap: 5px;">• Store policies & legal terms</div>
          <div style="display: flex; align-items: center; gap: 5px;">• Product pricing</div>
          <div style="display: flex; align-items: center; gap: 5px;">• Payment account details</div>
          <div style="display: flex; align-items: center; gap: 5px;">• Required 3rd-party access</div>
        </div>

        <div class="notice-box" style="margin-top: 9px; font-size: 8.5px; padding: 6px 11px;">
          <strong>Timeline Impact & Delay Disclaimer:</strong> Delays in providing required materials, approvals, credentials, or feedback may affect the project timeline. NOVAERA is not responsible for delays caused by missing or late client materials, third-party platforms, payment providers, hosting providers, domain providers, or other external services.
        </div>
      </div>
    </div>

    <div>
      <div class="section-header">
        <span class="section-num">05</span>
        <span class="section-title">Design & Revision Process</span>
        <div class="section-line"></div>
      </div>

      <div class="card-light" style="font-size: 9.5px; color: #334155; line-height: 1.48; padding: 11px 14px;">
        The website will be designed according to the agreed brand direction and project objectives. The client will have the opportunity to provide feedback during the design and development process. Feedback should be <strong>consolidated and provided clearly</strong> to avoid unnecessary delays. Requests that significantly change the approved direction, structure, functionality, or scope may require additional fees and timeline adjustments.
      </div>
    </div>
  </div>

  <div class="page-footer">
    <span>NOVAERA • PREMIUM REVENUE GROWTH SYSTEMS & DIGITAL INFRASTRUCTURE</span>
    <span>CONFIDENTIAL & PROPRIETARY</span>
    <span class="page-number">PAGE 2 OF 4</span>
  </div>
</div>

<!-- PAGE 3 -->
<div class="page" id="page-3">
  <div>
    <div class="top-bar">
      <div class="brand-group">
        <img class="logo-img" src="${logoSrc}" alt="NOVAERA">
        <span class="brand-name">NOVAERA</span>
        <span class="brand-tag">DIGITAL INFRASTRUCTURE</span>
      </div>
      <div class="doc-meta">
        <div class="doc-ref">REF: ${config.docRef}</div>
        <div class="doc-client-tag">CLIENT: ${config.clientBrand?.toUpperCase()} (${config.clientLocation?.toUpperCase()})</div>
      </div>
    </div>

    <div class="grid-2" style="margin-bottom: 11px;">
      <div class="card">
        <div class="section-header" style="margin-bottom: 5px;">
          <span class="section-num">06</span>
          <span class="section-title" style="font-size: 11px;">Domain Name</span>
        </div>
        <ul style="list-style: none; font-size: 9px; color: #475569; display: flex; flex-direction: column; gap: 3.5px; line-height: 1.38;">
          <li>• Domain registration and renewal are <strong>not included</strong> in the website development fee.</li>
          <li>• The domain remains client property and should preferably be registered under the client's own account.</li>
          <li>• If NOVAERA assists: domain fees are billed separately; registration and renewal costs are paid by the client.</li>
          <li>• Domain renewal is client responsibility unless a separate maintenance arrangement is agreed.</li>
          <li>• NOVAERA is not responsible for domain expiration caused by late or failed renewal payments.</li>
          <li>• Domain availability and pricing are set by the registrar and may change at any time.</li>
        </ul>
      </div>

      <div class="card">
        <div class="section-header" style="margin-bottom: 5px;">
          <span class="section-num">07</span>
          <span class="section-title" style="font-size: 11px;">Website Hosting</span>
        </div>
        <ul style="list-style: none; font-size: 9px; color: #475569; display: flex; flex-direction: column; gap: 3.5px; line-height: 1.38;">
          <li>• Website hosting is not included in the website development fee.</li>
          <li>• Hosting is a recurring 3rd-party service required to keep the website accessible online.</li>
          <li>• Billed separately from development and paid by the client.</li>
          <li>• Dependent on the hosting plan, storage, traffic, features, and infrastructure required.</li>
          <li>• If NOVAERA manages hosting, the applicable fee will be communicated separately.</li>
          <li>• Hosting fees must remain active for the website to remain online.</li>
          <li>• NOVAERA is not responsible for service interruptions, outages, pricing changes, or technical issues caused by third-party hosting providers.</li>
        </ul>
      </div>
    </div>

    <div style="margin-bottom: 11px;">
      <div class="section-header">
        <span class="section-num">08</span>
        <span class="section-title">Website Maintenance Ecosystem</span>
        <div class="section-line"></div>
      </div>

      <div style="font-size: 9.5px; color: #475569; margin-bottom: 7px;">
        Website maintenance is a separate recurring service and is not included in the development fee.
      </div>

      <div class="grid-2" style="margin-bottom: 7px;">
        <div class="card-light" style="display: flex; justify-content: space-between; align-items: center; padding: 9px 13px;">
          <div>
            <div class="info-label">Standard Maintenance Fee</div>
            <div style="font-family: 'Plus Jakarta Sans', sans-serif; font-size: 14.5px; font-weight: 700; color: #64748B; text-decoration: line-through;">
              ${maintStandardStr} / mo
            </div>
          </div>
          <span class="pill" style="font-size: 7.5px;">STANDARD RATE</span>
        </div>

        <div class="card-coral" style="display: flex; justify-content: space-between; align-items: center; padding: 9px 13px;">
          <div>
            <div class="info-label" style="color: #F26A55;">Special Project Client Rate</div>
            <div style="font-family: 'Plus Jakarta Sans', sans-serif; font-size: 16.5px; font-weight: 800; color: #F26A55;">
              ${maintDiscountStr} / mo
            </div>
          </div>
          <span class="pill pill-coral" style="font-size: 8px; font-weight: 700;">50% DISCOUNTED RATE</span>
        </div>
      </div>

      <div class="card-dark" style="margin-bottom: 7px; padding: 9px 15px; display: flex; justify-content: space-between; align-items: center;">
        <div>
          <div class="font-mono" style="font-size: 8px; font-weight: 700; letter-spacing: 0.14em; color: #F26A55;">
            COMPLIMENTARY ONBOARDING PRIVILEGE
          </div>
          <div class="font-display" style="font-size: 12.5px; font-weight: 700; margin-top: 2px;">
            First ${config.complimentaryMonths || 3} Months Website Maintenance Free of Charge
          </div>
          <div style="font-size: 8.5px; color: #CBD5E1; margin-top: 2px;">
            Maintenance billing begins from Month ${(config.complimentaryMonths || 3) + 1} after launch/handover. Has no cash value and cannot be exchanged for refund or credit.
          </div>
        </div>
        <div style="background: rgba(242, 106, 85, 0.2); border: 1px solid #F26A55; padding: 3.5px 11px; border-radius: 6px; text-align: center;">
          <div class="font-mono" style="font-size: 11px; font-weight: 800; color: #F26A55;">${config.complimentaryMonths || 3} MONTHS</div>
          <div class="font-mono" style="font-size: 7px; color: #FFFFFF;">100% FREE</div>
        </div>
      </div>

      <div class="grid-2">
        <div class="card" style="padding: 9px 11px;">
          <div class="font-mono" style="font-size: 8px; font-weight: 700; color: #166534; letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 5px; display: flex; align-items: center; gap: 4px;">
            <span style="width: 5px; height: 5px; border-radius: 50%; background: #22C55E;"></span>
            MAINTENANCE MAY INCLUDE
          </div>
          <ul style="list-style: none; font-size: 8px; color: #334155; display: flex; flex-direction: column; gap: 2.5px;">
            <li>✓ Website updates & content refreshes</li>
            <li>✓ Product catalogue updates</li>
            <li>✓ Minor design adjustments</li>
            <li>✓ Routine technical checks</li>
            <li>✓ Bug fixes related to the implemented website</li>
            <li>✓ Plugin, application, or integration updates</li>
            <li>✓ Basic website monitoring</li>
            <li>✓ General technical assistance</li>
          </ul>
        </div>

        <div class="card" style="padding: 9px 11px;">
          <div class="font-mono" style="font-size: 8px; font-weight: 700; color: #991B1B; letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 5px; display: flex; align-items: center; gap: 4px;">
            <span style="width: 5px; height: 5px; border-radius: 50%; background: #EF4444;"></span>
            MAINTENANCE DOES NOT INCLUDE
          </div>
          <ul style="list-style: none; font-size: 8px; color: #64748B; display: flex; flex-direction: column; gap: 2.5px;">
            <li>✕ New website pages & major redesigns</li>
            <li>✕ New major features & custom functionality</li>
            <li>✕ New custom development & new integrations</li>
            <li>✕ Extensive content entry</li>
            <li>✕ Third-party subscription fees</li>
            <li>✕ Domain fees & hosting fees</li>
            <li>✕ Payment gateway & platform transaction fees</li>
            <li><em>*Work outside scope quoted separately. Discontinue with notice.</em></li>
          </ul>
        </div>
      </div>
    </div>

    <div>
      <div class="section-header">
        <span class="section-num">09</span>
        <span class="section-title">Third-Party Services & Operational Fees</span>
        <div class="section-line"></div>
      </div>

      <div class="card-light" style="font-size: 9px; color: #334155; line-height: 1.38; padding: 9px 13px;">
        <p style="margin-bottom: 5px;">
          Third-party services are not included in the website development fee unless specifically stated. Any third-party fees required for the website are the client's responsibility. NOVAERA may recommend suitable third-party services based on the project's requirements:
        </p>
        <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 3px 10px; color: #475569; font-size: 8.5px;">
          <div>• Domain registration</div>
          <div>• Payment gateway fees</div>
          <div>• Premium plugins & themes</div>
          <div>• Web hosting services</div>
          <div>• Payment transaction fees</div>
          <div>• Third-party applications</div>
          <div>• Shopify / platform fees</div>
          <div>• Email hosting services</div>
          <div>• External APIs & stock assets</div>
        </div>
      </div>
    </div>
  </div>

  <div class="page-footer">
    <span>NOVAERA • PREMIUM REVENUE GROWTH SYSTEMS & DIGITAL INFRASTRUCTURE</span>
    <span>CONFIDENTIAL & PROPRIETARY</span>
    <span class="page-number">PAGE 3 OF 4</span>
  </div>
</div>

<!-- PAGE 4 -->
<div class="page" id="page-4">
  <div>
    <div class="top-bar">
      <div class="brand-group">
        <img class="logo-img" src="${logoSrc}" alt="NOVAERA">
        <span class="brand-name">NOVAERA</span>
        <span class="brand-tag">DIGITAL INFRASTRUCTURE</span>
      </div>
      <div class="doc-meta">
        <div class="doc-ref">REF: ${config.docRef}</div>
        <div class="doc-client-tag">CLIENT: ${config.clientBrand?.toUpperCase()} (${config.clientLocation?.toUpperCase()})</div>
      </div>
    </div>

    <div class="grid-2" style="margin-bottom: 7px;">
      <div class="card">
        <div class="section-header" style="margin-bottom: 4px;">
          <span class="section-num">10</span>
          <span class="section-title" style="font-size: 10.5px;">Payment Terms</span>
        </div>
        <div style="font-size: 8.5px; color: #334155; line-height: 1.38;">
          • Agreed website development fee: <strong>${devFeeIdrStr}</strong>.<br>
          • The project will proceed to the payment stage after confirming by replying <strong>“AGREE”</strong>.<br>
          • Payment must be completed according to the invoice provided by NOVAERA.<br>
          • Development work will commence after required payment has been received and scheduled.<br>
          • Domain, hosting, maintenance, and third-party fees will be invoiced separately where applicable.
        </div>
      </div>

      <div class="card">
        <div class="section-header" style="margin-bottom: 4px;">
          <span class="section-num">11</span>
          <span class="section-title" style="font-size: 10.5px;">Project Timeline</span>
        </div>
        <div style="font-size: 8.5px; color: #334155; line-height: 1.38;">
          • Estimated timeline based on scope, responsiveness, assets, and turnaround.<br>
          • <strong>The client has indicated a preferred launch target of ${config.targetLaunchDate}.</strong><br>
          • This target may be adjusted if project requirements, client feedback, content delivery, approvals, or third-party dependencies affect the development schedule.
        </div>
      </div>
    </div>

    <div class="grid-4" style="margin-bottom: 7px;">
      <div class="card-light" style="padding: 7px 9px;">
        <div class="font-mono" style="font-size: 7.5px; font-weight: 700; color: #0A0A0A; margin-bottom: 3px; display: flex; align-items: center; gap: 3px;">
          <span class="section-num" style="padding: 0.5px 3.5px; font-size: 7px;">12</span>
          <span>APPROVAL & LAUNCH</span>
        </div>
        <div style="font-size: 7.8px; color: #475569; line-height: 1.3;">
          Client checks content, product info, pricing, links, contacts, shipping, payments & policies before launch. Post-launch changes fall under maintenance or new quotes.
        </div>
      </div>

      <div class="card-light" style="padding: 7px 9px;">
        <div class="font-mono" style="font-size: 7.5px; font-weight: 700; color: #0A0A0A; margin-bottom: 3px; display: flex; align-items: center; gap: 3px;">
          <span class="section-num" style="padding: 0.5px 3.5px; font-size: 7px;">13</span>
          <span>OWNERSHIP & ACCESS</span>
        </div>
        <div style="font-size: 7.8px; color: #475569; line-height: 1.3;">
          Upon full settlement, client retains ownership of custom assets and accounts, subject to platform terms. NOVAERA retains access required for support.
        </div>
      </div>

      <div class="card-light" style="padding: 7px 9px;">
        <div class="font-mono" style="font-size: 7.5px; font-weight: 700; color: #0A0A0A; margin-bottom: 3px; display: flex; align-items: center; gap: 3px;">
          <span class="section-num" style="padding: 0.5px 3.5px; font-size: 7px;">14</span>
          <span>ADDITIONAL WORK</span>
        </div>
        <div style="font-size: 7.8px; color: #475569; line-height: 1.3;">
          Requests outside approved scope (new pages, features, logic, integrations) will be quoted separately and proceed only after mutual agreement.
        </div>
      </div>

      <div class="card-light" style="padding: 7px 9px;">
        <div class="font-mono" style="font-size: 7.5px; font-weight: 700; color: #0A0A0A; margin-bottom: 3px; display: flex; align-items: center; gap: 3px;">
          <span class="section-num" style="padding: 0.5px 3.5px; font-size: 7px;">15</span>
          <span>COMMUNICATION</span>
        </div>
        <div style="font-size: 7.8px; color: #475569; line-height: 1.3;">
          Primary communication is via project chat. Clear and timely feedback is expected. A single client decision-maker is preferred for consistency.
        </div>
      </div>
    </div>

    <div style="margin-bottom: 7px;">
      <div class="section-header" style="margin-bottom: 4px;">
        <span class="section-num">16</span>
        <span class="section-title" style="font-size: 11px;">Client Acceptance & Confirmation Terms</span>
        <div class="section-line"></div>
      </div>

      <p style="font-size: 8.5px; color: #475569; margin-bottom: 4px;">
        By replying <strong>“AGREE”</strong> to this document, the client formally acknowledges and confirms that:
      </p>

      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 3.5px 9px;">
        <div style="display: flex; gap: 5px; font-size: 8.2px; color: #1E293B; background: #F8FAFC; border: 1px solid #E2E8F0; padding: 3px 6px; border-radius: 4px;">
          <strong style="color: #F26A55; font-family: 'JetBrains Mono';">01</strong>
          <span>The project development fee of ${devFeeIdrStr} has been agreed upon.</span>
        </div>
        <div style="display: flex; gap: 5px; font-size: 8.2px; color: #1E293B; background: #F8FAFC; border: 1px solid #E2E8F0; padding: 3px 6px; border-radius: 4px;">
          <strong style="color: #F26A55; font-family: 'JetBrains Mono';">02</strong>
          <span>Domain costs are separate from the website development fee.</span>
        </div>
        <div style="display: flex; gap: 5px; font-size: 8.2px; color: #1E293B; background: #F8FAFC; border: 1px solid #E2E8F0; padding: 3px 6px; border-radius: 4px;">
          <strong style="color: #F26A55; font-family: 'JetBrains Mono';">03</strong>
          <span>Hosting costs are separate from the website development fee.</span>
        </div>
        <div style="display: flex; gap: 5px; font-size: 8.2px; color: #1E293B; background: #F8FAFC; border: 1px solid #E2E8F0; padding: 3px 6px; border-radius: 4px;">
          <strong style="color: #F26A55; font-family: 'JetBrains Mono';">04</strong>
          <span>Standard website maintenance is ${maintStandardStr}/month, with a special discounted rate of ${maintDiscountStr}/month.</span>
        </div>
        <div style="display: flex; gap: 5px; font-size: 8.2px; color: #1E293B; background: #F8FAFC; border: 1px solid #E2E8F0; padding: 3px 6px; border-radius: 4px;">
          <strong style="color: #F26A55; font-family: 'JetBrains Mono';">05</strong>
          <span>The first ${config.complimentaryMonths || 3} months of website maintenance are provided free of charge.</span>
        </div>
        <div style="display: flex; gap: 5px; font-size: 8.2px; color: #1E293B; background: #F8FAFC; border: 1px solid #E2E8F0; padding: 3px 6px; border-radius: 4px;">
          <strong style="color: #F26A55; font-family: 'JetBrains Mono';">06</strong>
          <span>Maintenance billing will begin from Month ${(config.complimentaryMonths || 3) + 1} after the website launch or project handover.</span>
        </div>
        <div style="display: flex; gap: 5px; font-size: 8.2px; color: #1E293B; background: #F8FAFC; border: 1px solid #E2E8F0; padding: 3px 6px; border-radius: 4px;">
          <strong style="color: #F26A55; font-family: 'JetBrains Mono';">07</strong>
          <span>Third-party services and subscriptions are billed separately unless explicitly stated otherwise.</span>
        </div>
        <div style="display: flex; gap: 5px; font-size: 8.2px; color: #1E293B; background: #F8FAFC; border: 1px solid #E2E8F0; padding: 3px 6px; border-radius: 4px;">
          <strong style="color: #F26A55; font-family: 'JetBrains Mono';">08</strong>
          <span>Additional work outside the agreed scope may incur additional fees.</span>
        </div>
        <div style="display: flex; gap: 5px; font-size: 8.2px; color: #1E293B; background: #F8FAFC; border: 1px solid #E2E8F0; padding: 3px 6px; border-radius: 4px;">
          <strong style="color: #F26A55; font-family: 'JetBrains Mono';">09</strong>
          <span>Project timelines depend on timely client feedback, content, approvals, and third-party services.</span>
        </div>
        <div style="display: flex; gap: 5px; font-size: 8.2px; color: #1E293B; background: #F8FAFC; border: 1px solid #E2E8F0; padding: 3px 6px; border-radius: 4px;">
          <strong style="color: #F26A55; font-family: 'JetBrains Mono';">10</strong>
          <span>The client is ready to proceed to the payment stage.</span>
        </div>
      </div>
    </div>

    <div>
      <div class="section-header" style="margin-bottom: 4px;">
        <span class="section-num">17</span>
        <span class="section-title" style="font-size: 11px;">Next Step & Execution</span>
        <div class="section-line"></div>
      </div>

      <div class="card-coral" style="display: flex; justify-content: space-between; align-items: center; padding: 9px 13px; margin-bottom: 7px;">
        <div>
          <div class="font-mono" style="font-size: 8px; font-weight: 700; color: #F26A55; letter-spacing: 0.12em;">ACTION REQUIRED</div>
          <div class="font-display" style="font-size: 13.5px; font-weight: 800; color: #0A0A0A;">
            To proceed with the project, please reply: <span style="color: #F26A55;">“AGREE”</span>
          </div>
          <div style="font-size: 8.5px; color: #475569; margin-top: 1px;">
            Once NOVAERA receives your confirmation, we will proceed with the payment invoice and project scheduling.
          </div>
        </div>
        <div style="background: #0A0A0A; color: #FFFFFF; font-family: 'JetBrains Mono', monospace; font-size: 9.5px; font-weight: 700; padding: 6px 14px; border-radius: 5px; letter-spacing: 0.08em; white-space: nowrap;">
          REPLY “AGREE”
        </div>
      </div>

      <div class="sign-grid">
        <div class="sign-box">
          <div class="sign-header">PREPARED BY SERVICE PROVIDER</div>
          <div style="display: flex; align-items: center; gap: 7px; margin-bottom: 3px;">
            <img class="logo-img" src="${logoSrc}" alt="NOVAERA" style="width: 18px; height: 18px;">
            <span class="font-display" style="font-weight: 800; font-size: 12px; letter-spacing: 0.08em; color: #0A0A0A;">NOVAERA</span>
          </div>
          <div style="font-size: 8px; color: #64748B;">
            Premium Revenue Growth Systems & Digital Infrastructure
          </div>
          <div class="sign-line">Authorized NOVAERA Representative</div>
          <div class="sign-meta">STATUS: TRANSMITTED • READY FOR EXECUTION</div>
        </div>

        <div class="sign-box">
          <div class="sign-header">CONFIRMED & ACCEPTED BY CLIENT</div>
          <div style="font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 800; font-size: 12px; color: #0A0A0A; margin-bottom: 3px;">
            ${config.clientBrand?.toUpperCase()} (${config.clientLocation?.toUpperCase()})
          </div>
          <div style="font-size: 8px; color: #64748B;">
            Client Acceptance via Project Chat Response
          </div>
          <div class="sign-line">Chat Confirmation: “AGREE”</div>
          <div class="sign-meta">TARGET LAUNCH: ${config.targetLaunchDate?.toUpperCase()}</div>
        </div>
      </div>
    </div>
  </div>

  <div class="page-footer">
    <span>NOVAERA • PREMIUM REVENUE GROWTH SYSTEMS & DIGITAL INFRASTRUCTURE</span>
    <span>CONFIDENTIAL & PROPRIETARY</span>
    <span class="page-number">PAGE 4 OF 4</span>
  </div>
</div>

</body>
</html>`;
}
