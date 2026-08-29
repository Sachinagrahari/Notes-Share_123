
export type Note = {
  id: string;
  title: string;
  description: string;
  tags: string[];
  academicLevel: string;
  subject: string;
  language: string;
  fileType: 'PDF' | 'DOCX' | 'PNG' | 'JPG';
  uploader: string; // User ID or name
  uploadDate: string; // ISO Date string
  downloads: number;
  rating: number; // e.g., 1-5
  previewUrl?: string; // URL for a preview image
  fileUrl: string; // URL to the actual file
};

export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  uploadedNotes: string[]; // Array of Note IDs
  savedNotes: string[]; // Array of Note IDs (My Library)
  downloadHistory: Array<{ noteId: string; downloadDate: string }>;
};

export type AcademicLevel = 'High School' | 'Undergraduate' | 'Postgraduate' | 'Professional';
export type Subject = 'Mathematics' | 'Science' | 'History' | 'Literature' | 'Computer Science' | 'Art' | 'Other';
export type Language = 'English' | 'Spanish' | 'French' | 'German' | 'Chinese' | 'Other';
export type FileType = 'PDF' | 'DOCX' | 'PNG' | 'JPG';

export type ChatMessage = {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: number;
  recommendedNotes?: string[];
  studyTip?: string;
};
