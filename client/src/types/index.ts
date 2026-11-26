export interface PromptEntry {
  id: number;
  content: string;
  timestamp: Date;
}

export interface AppConfig {
  version: string;
  provider: string;
  model: string;
  mode: string;
}
