export interface IDocumentReference {
  file: string;
  file_id: number;
  page: number;
  quote: string;
}

export interface IAssistantResponse {
  content: string;
  references: IDocumentReference [];
}