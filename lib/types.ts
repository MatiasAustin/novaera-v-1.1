export interface CaseStudyKpi {
  value: string;
  label: string;
  context?: string;
}

export interface CaseStudyBeforeAfter {
  metric: string;
  before: string;
  after: string;
  delta: string;
}

export interface CaseStudyPhase {
  phase: string;
  duration: string;
  details: string;
}

export interface CaseStudyTestimonial {
  quote: string;
  author: string;
  role: string;
}

export interface VisualExhibit {
  url: string;
  category: string;
  title: string;
  caption: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  category: string;
  industry?: string;
  market?: string;
  timeline?: string;
  engagementScope?: string[];
  metric: string;
  metricLabel: string;
  kpiHighlights?: CaseStudyKpi[];
  tags: string[];
  imageUrl: string;
  galleryImages?: string[];
  visualExhibits?: VisualExhibit[];
  carouselSlides?: string[];
  summary: string;
  challenge: string;
  systemBuilt: {
    visibility: string[];
    acquisition: string[];
    infrastructure: string[];
  };
  executionPhases?: CaseStudyPhase[];
  beforeAfter?: CaseStudyBeforeAfter[];
  results: string[];
  testimonial?: CaseStudyTestimonial;
}

export interface PortfolioItem {
  id: string;
  slug: string;
  name: string;
  client?: string;
  category: string;
  industry: string;
  market?: string;
  year?: string;
  timeline?: string;
  liveUrl?: string;
  description: string;
  imageUrl: string;
  objectives: string;
  creativeDirection?: string;
  deliverables: string[];
  techStack?: string[];
  impactMetrics?: { value: string; label: string }[];
  results: string[];
  mediaUrls: string[];
  visualExhibits?: VisualExhibit[];
  carouselSlides?: string[];
  featured: boolean;
  status: string;
}

export interface ServiceDetail {
  id: string;
  title: string;
  tagline: string;
  description: string;
  capabilities: string[];
  metricsDelivered: string;
  deliverablesPeriod: string;
}

export interface BlogArticle {
  id: string;
  title: string;
  slug?: string;
  category: string;
  readTime: string;
  date: string;
  author?: string;
  summary: string;
  content: string; // Updated to support full string content in Markdown/HTML style
}

export type OnboardingStatus = 
  | "New"
  | "Negotiate"
  | "In Review"
  | "Needs Clarification"
  | "Approved"
  | "On Progress"
  | "In Production"
  | "Completed"
  | "Complete"
  | "Archived";

export type ClientStatus = "Negotiate" | "On Progress" | "Complete" | "Active";

export interface OnboardingFile {
  id: string;
  name: string;
  size: number;
  type: string;
  url: string;
  category?: string;
  uploadedAt: string;
}

export interface CompetitorBenchmark {
  url: string;
  like: string;
  dislike: string;
}

export interface OnboardingAnswers {
  // Step 1: Business Information
  businessName: string;
  industry: string;
  industryOther?: string;
  currentWebsiteUrl?: string;
  instagramUrl?: string;
  tiktokUrl?: string;
  facebookUrl?: string;
  googleBusinessUrl?: string;
  businessEmail: string;
  businessPhone?: string;
  businessCountry: string;
  businessCity: string;
  additionalLocations?: string;
  businessDescription: string;

  // Step 2: Website Goals
  primaryGoals: string[];
  primaryGoalOther?: string;
  primaryAction: string;
  primaryActionOther?: string;
  currentProblems?: string;
  successMetrics?: string;

  // Step 3: Target Audience
  primaryCustomer: string;
  customerLocations: string[];
  customerLocationOther?: string;
  customerType: string;
  pricePositioning: string;
  customerPainPoints?: string;
  decisionFactors: string[];
  decisionFactorOther?: string;

  // Step 4: Brand Direction
  hasBrandGuidelines: string;
  brandPersonality: string[];
  brandPersonalityOther?: string;
  brandFeelDescription?: string;
  avoidStyles?: string;

  // Step 5: Website Structure
  hasExistingStructure: string;
  requiredPages: string[];
  requiredPageOther?: string;
  additionalPages?: string;
  navigationPreference?: string;

  // Step 6: Content & Assets
  assetAvailability: Record<string, string>; // key: assetName, value: 'Available' | 'Need NOVAERA to create' | 'Will provide later' | 'Not applicable'
  hasWebsiteCopy: string;

  // Step 7: Features & Functionality
  features: string[];
  featureOther?: string;
  // E-commerce conditional fields
  ecommerceProductCount?: string;
  ecommercePaymentProvider?: string;
  ecommerceShippingRequirements?: string;
  ecommerceInventorySystem?: string;
  ecommerceOtherIntegrations?: string;
  // Booking conditional fields
  bookingPlatform?: string;
  bookingCalendar?: string;
  bookingDuration?: string;
  bookingLocation?: string;
  bookingPaymentRequired?: string;
  // CRM conditional fields
  crmName?: string;
  crmIntegrationRequirements?: string;

  // Step 8: Competitors & References
  competitors: CompetitorBenchmark[];
  designReferences: string[];
  benchmarkWebsites?: string;
  avoidWebsites?: string;

  // Step 9: SEO & Discoverability
  primaryKeywords: string[];
  targetLocations: string[];
  targetLocationOther?: string;
  seoGoogleBusinessUrl?: string;
  currentlyRanksOnGoogle: string;
  usesGoogleSearchConsole: string;
  specificTargetFocus?: string;

  // Step 10: Project & Approval
  desiredLaunchDate?: string;
  projectPriority: string;
  primaryContactName: string;
  primaryContactEmail: string;
  primaryContactPhone?: string;
  primaryContactRole?: string;
  decisionMakerName?: string;
  decisionMakerEmail?: string;
  decisionMakerRole?: string;
  approverName?: string;
  approverEmail?: string;
  feedbackProcess: string;
  deadlinesOrConstraints?: string;
}

export interface OnboardingNote {
  id: string;
  submissionId: string;
  author: string;
  role: string;
  content: string;
  createdAt: string;
}

export interface OnboardingStatusHistory {
  id: string;
  submissionId: string;
  fromStatus: OnboardingStatus;
  toStatus: OnboardingStatus;
  author: string;
  note?: string;
  timestamp: string;
}

export interface ClarificationRequest {
  id: string;
  submissionId: string;
  requestedFields: string[];
  message: string;
  resolved: boolean;
  createdAt: string;
  resolvedAt?: string;
}

export interface OnboardingAgreementConfig {
  docRef?: string;
  developmentFeeIdr?: number;
  developmentFeeSgd?: number;
  exchangeRate?: number;
  maintenanceFeeStandardIdr?: number;
  maintenanceFeeDiscountIdr?: number;
  maintenanceFeeDiscountSgd?: number;
  complimentaryMonths?: number;
  targetLaunchDate?: string;
  referenceWebsite?: string;
  brandDirection?: string[];
  visualStandards?: string[];
  features?: string[];
  clientBrand?: string;
  clientLocation?: string;
  clientContactName?: string;
  clientEmail?: string;
  clientPhone?: string;
  currentWebsite?: string;
  primaryGoal?: string;
  targetAudience?: string;
  projectType?: string;
  notes?: string;
  updatedAt?: string;
}

export interface OnboardingSubmission {
  id: string;
  clientName: string;
  company: string;
  email: string;
  phone?: string;
  service: string;
  status: OnboardingStatus;
  assignedProject?: string;
  createdAt: string;
  updatedAt: string;
  resumeToken: string;
  declarationAccuracy: boolean;
  declarationScope: boolean;
  answers: OnboardingAnswers;
  uploadedFiles: OnboardingFile[];
  notes?: OnboardingNote[];
  statusHistory?: OnboardingStatusHistory[];
  clarificationRequests?: ClarificationRequest[];
  agreementConfig?: OnboardingAgreementConfig;
}

export interface OnboardingDraft {
  token: string;
  service: string;
  step: number;
  answers: Partial<OnboardingAnswers>;
  uploadedFiles: OnboardingFile[];
  updatedAt: string;
}

export interface OnboardingAnalyticsEvent {
  id: string;
  eventName: string;
  step?: number;
  sessionId: string;
  metadata?: Record<string, any>;
  timestamp: string;
}

export interface InvoicePaymentDetails {
  beneficiary?: string;
  bankName?: string;
  accountNo?: string;
  swiftBic?: string;
  payNowUen?: string;
}

export const DEFAULT_INVOICE_PAYMENT_DETAILS: InvoicePaymentDetails = {
  beneficiary: "NOVAERA GLOBAL SYSTEMS PTE LTD",
  bankName: "DBS Bank Ltd Singapore",
  accountNo: "072-903821-4",
  swiftBic: "DBSSSGSG",
  payNowUen: "202489211K"
};

export interface InvoiceItem {
  name: string;
  description: string;
  quantity: number;
  rate: number;
  amount: number;
}

export interface Invoice {
  id: string;
  invoiceNumber?: string;
  client: string;
  clientCompany?: string;
  clientEmail?: string;
  clientAddress?: string;
  amount: number;
  type?: string;
  date: string;
  dueDate?: string;
  status: string;
  currency?: string;
  items?: InvoiceItem[];
  notes?: string;
  showPaymentDetails?: boolean;
  paymentDetails?: InvoicePaymentDetails;
}

export interface AppSettings {
  whatsappNumber: string;
  consultantName: string;
  consultancyDomain?: string;
  signatureColor?: string;
  operationalTimezone?: string;
  directWhatsappOnlyAfterQualification: boolean;
}

export const DEFAULT_APP_SETTINGS: AppSettings = {
  whatsappNumber: "6589282026",
  consultantName: "NOVAERA Partner Team",
  consultancyDomain: "https://novaera.sg",
  signatureColor: "#F26A55",
  operationalTimezone: "Asia/Singapore",
  directWhatsappOnlyAfterQualification: true,
};

