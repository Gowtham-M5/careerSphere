// Centralized Portfolio Tracking and Synchronization Module
// Handles Supabase access, initialization, and automated tracking of user milestones across all dashboards.

import { supabase } from '../App';

export interface PortfolioCredential {
  id: string;
  type: 'dsa' | 'hackathon' | 'milestone' | 'mentorship';
  title: string;
  subtitle?: string;
  timestamp: string;
}

export interface SharedPortfolio {
  fullName: string;
  category: 'fresher' | 'shifter' | 'laidoff';
  targetRole: string;
  collegeName?: string;
  degree?: string;
  currentDomain?: string;
  previousCompany?: string;
  yearsOfExperience?: number;
  gitHubUrl: string;
  linkedInUrl: string;
  avatarChoice: string;
  avatarUrl?: string;
  skills: string[];
  completedCredentials: PortfolioCredential[];
}

// Map of default initial skills per category for zero-friction auto-fill
const defaultSkillsMap = {
  fresher: ['JavaScript', 'TypeScript', 'React.js', 'HTML5/CSS3', 'Vite', 'Tailwind CSS'],
  shifter: ['Agile Coordination', 'Operations Management', 'Analytical Thinking', 'Systems Thinking', 'Excel / Reporting'],
  laidoff: ['System Architecture', 'CI/CD Pipelines', 'Docker', 'Kubernetes', 'Cloud Security (AWS)', 'Node.js', 'Distributed Systems']
};

/**
 * Initializes and retrieves the Unified Shared Portfolio from Supabase.
 * Auto-fills using onboarding configuration if no portfolio is found.
 */
export async function getOrCreateSharedPortfolio(email: string, onboardingData?: any): Promise<SharedPortfolio> {
  let fetchedOnboardingData = onboardingData;

  try {
    const { data } = await supabase
      .from('users')
      .select('*')
      .eq('email', email)
      .single();
    if (data) {
      if (data.sharedPortfolio) {
        return data.sharedPortfolio as SharedPortfolio;
      }
      fetchedOnboardingData = fetchedOnboardingData || data;
    }
  } catch (e) {
    console.error("Error parsing global portfolio from Supabase", e);
  }

  // Fallback / Auto-fill instantly from onboarding configuration
  const category = (fetchedOnboardingData?.category || localStorage.getItem(`user_category_${email}`) || 'fresher') as 'fresher' | 'shifter' | 'laidoff';
  
  let fullName = email.split('@')[0];
  fullName = fullName.charAt(0).toUpperCase() + fullName.slice(1);
  if (!fullName || fullName === 'Guest') fullName = 'Candidate';

  let targetRole = 'Software Engineer';
  let collegeName = 'Institutional Engineering College';
  let degree = 'Computer Science foundations';
  let currentDomain = '';
  let previousCompany = '';
  let yearsOfExperience = 0;
  let skills = [...defaultSkillsMap[category]];

  if (fetchedOnboardingData) {
    if (category === 'fresher' && fetchedOnboardingData.fresherData) {
      targetRole = fetchedOnboardingData.fresherData.targetJobRole || targetRole;
    } else if (category === 'shifter' && fetchedOnboardingData.shifterData) {
      currentDomain = fetchedOnboardingData.shifterData.currentDomain || 'Quality Control';
      targetRole = fetchedOnboardingData.shifterData.targetDomain || 'Cloud Developer';
    } else if (category === 'laidoff' && fetchedOnboardingData.laidoffData) {
      previousCompany = fetchedOnboardingData.laidoffData.previousCompany || 'Technology Corporation';
      targetRole = fetchedOnboardingData.laidoffData.lastRoleHeld || 'Senior Lead Engineer';
      yearsOfExperience = fetchedOnboardingData.laidoffData.yearsOfExperience || 3;
      if (fetchedOnboardingData.laidoffData.coreSkills && fetchedOnboardingData.laidoffData.coreSkills.length > 0) {
        skills = fetchedOnboardingData.laidoffData.coreSkills;
      }
    }
  }

  const initialPortfolio: SharedPortfolio = {
    fullName,
    category,
    targetRole,
    collegeName: category === 'fresher' ? collegeName : undefined,
    degree: category === 'fresher' ? degree : undefined,
    currentDomain: category === 'shifter' ? currentDomain : undefined,
    previousCompany: category === 'laidoff' ? previousCompany : undefined,
    yearsOfExperience: category === 'laidoff' ? yearsOfExperience : undefined,
    gitHubUrl: 'https://github.com/active-builder',
    linkedInUrl: 'https://linkedin.com/in/active-builder',
    avatarChoice: category === 'fresher' ? 'code_pilot' : category === 'shifter' ? 'neural_weaver' : 'architect',
    avatarUrl: '',
    skills,
    completedCredentials: []
  };

  // Persist fallback to Supabase
  try {
    await supabase
      .from('users')
      .update({ sharedPortfolio: initialPortfolio })
      .eq('email', email);
  } catch (error) {
    console.error("Error setting dynamic fallback portfolio in Supabase", error);
  }

  return initialPortfolio;
}

/**
 * Saves changes to the shared portfolio inside Supabase
 */
export async function saveSharedPortfolio(email: string, portfolio: SharedPortfolio): Promise<void> {
  try {
    await supabase
      .from('users')
      .update({ sharedPortfolio: portfolio })
      .eq('email', email);
  } catch (error) {
    console.error("Error saving shared portfolio to Supabase", error);
    throw error;
  }
}

/**
 * Automated tracking mechanism: appends credentials directly to the live portfolio list inside Supabase
 */
export async function trackPortfolioEvent(
  email: string, 
  type: 'dsa' | 'hackathon' | 'milestone' | 'mentorship', 
  title: string, 
  subtitle: string
): Promise<void> {
  try {
    const portfolio = await getOrCreateSharedPortfolio(email);
    
    // Guard against duplicate titles of similar types
    const isDuplicate = portfolio.completedCredentials.some(
      crit => crit.type === type && crit.title.toLowerCase() === title.toLowerCase()
    );
    
    if (isDuplicate) return;

    const newCredential: PortfolioCredential = {
      id: `${type}-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      type,
      title,
      subtitle,
      timestamp: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      })
    };

    portfolio.completedCredentials = [newCredential, ...portfolio.completedCredentials];
    await saveSharedPortfolio(email, portfolio);
  } catch (error) {
    console.error("Error tracking portfolio event in Supabase", error);
  }
}

/**
 * Helper to fetch category-specific portfolio configurations from Supabase
 */
export async function getCustomPortfolioData(email: string, category: 'fresher' | 'shifter' | 'laidoff'): Promise<any> {
  try {
    const { data } = await supabase
      .from('users')
      .select('*')
      .eq('email', email)
      .single();
    if (data) {
      if (category === 'fresher' && data.fresherPortfolioData) {
        return data.fresherPortfolioData;
      }
      if (category === 'laidoff' && data.laidoffPortfolioData) {
        return data.laidoffPortfolioData;
      }
      if (category === 'shifter' && data.shifterPortfolioData) {
        return data.shifterPortfolioData;
      }
    }
  } catch (error) {
    console.error(`Error loading custom ${category} portfolio from Supabase`, error);
  }
  return null;
}

/**
 * Helper to save category-specific portfolio configurations to Supabase
 */
export async function saveCustomPortfolioData(email: string, category: 'fresher' | 'shifter' | 'laidoff', data: any): Promise<void> {
  const fieldName = `${category}PortfolioData`;
  try {
    await supabase
      .from('users')
      .update({ [fieldName]: data })
      .eq('email', email);
  } catch (error) {
    console.error(`Error saving custom ${category} portfolio to Supabase`, error);
    throw error;
  }
}
