import type { SurveyPoll } from '@repo/models';

export interface Certification {
  topic: string;
  company: string;
  when: string;
}

export interface Convention {
  name: string;
  language: string;
  start: string;
  end?: string;
  program?: string;
}

export interface Links {
  slides?: string;
  video?: string;
  audio?: string;
  feedbacks?: string;
}

export interface Period {
  from: string;
  to?: string;
}

export interface Platform {
  type: string;
  technos: string[];
}

export interface Podcast {
  name: string;
  author?: string;
  title?: string;
  language: string;
  episode?: string;
  description?: string;
  when: string;
  links?: Links;
  pictureId?: string;
}

export interface Project {
  name: string;
  description: string;
}

export type RemoteType = 'FULLTIME' | 'HYBRID' | 'NONE';
export interface Remote {
  type: RemoteType;
  where: string;
}

export interface Social {
  name: string;
  handle: string;
  link: string;
}

export interface Stack {
  type: string;
  technos: (string | Platform)[];
}

export interface TalkSubject {
  availableForCfp: boolean;
  topic: string;
  summary?: string;
  descriptions?: string[];
  survey?: SurveyPoll;
}

export interface Talk {
  subjectId: string;
  conventionId: string;
  when: string;
  links?: Links;
  pictureId?: string;
}

export interface Training {
  topic: string;
  company: string;
  when: string;
}

export type Education = Period & {
  school: string;
  fullname?: string;
  diploma?: string;
  speciality?: string;
};

export interface Task {
  name: string;
  subtasks?: Task[];
}

interface Role {
  role?: string;
  descriptions?: string[];
  tasks?: Task[];
}

export type Experience = Period &
  Role & {
    company?: string;
    remote?: RemoteType;
    summarize?: boolean;
    subjobs?: Experience[];
    projects?: Project[];
    stacks?: Stack[];
  };

export interface Resume {
  firstname: string;
  lastname: string;
  birthdate: string;
  firstExperience: string;
  email: string;
  website: string;
  title: string;
  location: string;
  zipCode: string;
  remotes: Remote[];
  hobbies: string;
  biographies: string[];
  descriptions: string[];
  skills: string[];
  socials: Social[];
  experiences: Experience[];
  conventions: Map<string, Convention>;
  talkSubjects: Map<string, TalkSubject>;
  talks: Talk[];
  podcasts: Podcast[];
  educations: Education[];
  trainings: Training[];
  certifications: Certification[];
  volunteering: Volunteering[];
}

export type ConventionWithDate = Convention & { when: string };
export type TalkWithConventions = TalkSubject & Talk & { conventions: ConventionWithDate[] };

export type TalkWithSubject = Talk & TalkSubject;

export type ConventionWithTalks = Convention & {
  talks: TalkWithSubject[];
  coming: boolean;
};

export type SubVolunteering = Period & Role;

export type Volunteering = Period &
  Role & {
    name: string;
    description: string;
    site: string;
    lightLogoId: string;
    darkLogoId: string;
    subVolunteering?: SubVolunteering[];
  };
