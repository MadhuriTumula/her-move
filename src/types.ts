export type UserRole = 'visitor' | 'member' | 'mentor' | 'chapter_lead' | 'super_admin';
export type CareerStage = 'student' | 'early_career' | 'professional' | 'senior' | 'other';
export type MentorshipStatus = 'pending' | 'matched' | 'closed';
export type ResourceType = 'job' | 'internship' | 'resume_help' | 'workshop' | 'article';
export type EventCategory = 'Game Night' | 'Coffee Chat' | 'Career Workshop' | 'Mentor Mixer' | 'Community Gathering';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  chapterId?: string;
  photoUrl?: string;
  bio?: string;
  careerStage?: CareerStage;
  interests?: string[];
  helpOffered?: string[];
  helpWanted?: string[];
  mentorAvailable?: boolean;
  createdAt: any;
  updatedAt: any;
}

export interface Chapter {
  id: string;
  name: string;
  institutionName: string;
  institutionType: string;
  city: string;
  description: string;
  leadUserId: string;
  isActive: boolean;
  createdAt: any;
}

export interface Event {
  id: string;
  chapterId: string;
  title: string;
  category: EventCategory;
  description: string;
  dateTime: any;
  location: string;
  capacity?: number;
  createdBy: string;
  rsvps: string[]; // array of user IDs
}

export interface MentorshipRequest {
  id: string;
  requesterUserId: string;
  mentorUserId: string;
  topic: string;
  status: MentorshipStatus;
  notes?: string;
  createdAt: any;
}

export interface Resource {
  id: string;
  chapterId: string;
  title: string;
  type: ResourceType;
  description: string;
  link: string;
  createdBy: string;
  createdAt: any;
}

export interface Application {
  id: string;
  name: string;
  email: string;
  institution: string;
  chapterInterest: string;
  message: string;
  status: 'pending' | 'reviewed' | 'approved' | 'rejected';
  createdAt: any;
}
