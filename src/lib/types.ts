export interface ResourceStatus {
  exists: boolean;
  url: string;
}

export interface SignalStatus {
  hasCopyright: boolean;
  hasAttribution: boolean;
  hasCitationPolicy: boolean;
  hasAIUsagePolicy: boolean;
  hasCanonical: boolean;
}

export interface AnalyzeResult {
  success: true;
  url: string;
  domain: string;
  title: string;
  description: string;
  contentLength: number;
  canonicalUrl: string;
  robotsTxt: ResourceStatus;
  llmsTxt: ResourceStatus;
  signals: SignalStatus;
  recommendations: string[];
  generatedLlmsTxt: string;
  generatedAttributionPolicy: string;
  markdownReport: string;
}

export interface AnalyzeError {
  success: false;
  error: string;
}
