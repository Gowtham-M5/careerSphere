export type ViewType = 'home' | 'success_dashboard_placeholder' | 'fresher_dashboard' | 'alternative_dashboard' | 'terminal_pivot_matrix' | 'laidoff_dashboard' | 'career_shifter_dashboard';

export type CategoryType = 'fresher' | 'shifter' | 'laidoff';

export interface AuthData {
  usernameOrEmail: string;
  password?: string;
}

export interface FresherFormData {
  targetJobRole: string;
  letAiRecommend: boolean;
  resumeName?: string;
  resumeSize?: string;
  resumeStatus?: 'idle' | 'uploading' | 'completed';
}

export interface ShifterFormData {
  currentDomain: string;
  targetDomain: string;
  resumeName?: string;
  resumeSize?: string;
  resumeStatus?: 'idle' | 'uploading' | 'completed';
}

export interface LaidOffFormData {
  previousCompany: string;
  lastRoleHeld: string;
  yearsOfExperience: number;
  coreSkills: string[];
  openToMentorship: boolean;
  resumeName?: string;
  resumeSize?: string;
  resumeStatus?: 'idle' | 'uploading' | 'completed';
}

export interface FullOnboardingData {
  auth: AuthData;
  category: CategoryType | null;
  fresherData: FresherFormData;
  shifterData: ShifterFormData;
  laidoffData: LaidOffFormData;
}
