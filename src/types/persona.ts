// Industry Persona Types for B2B AI Solutions

export interface ObjectionResponse {
    id: string;
    objection: string;
    response: string;
}

export interface AiUseCase {
    id: string;
    title: string;
    description: string;
    painPoints: string[];
    attachmentName?: string;
    attachmentUrl?: string;
}

export interface MessageTemplate {
    id: string;
    name: string;
    subject?: string;    // For emails
    content: string;
    isDefault: boolean;
}

export interface PersonaTemplates {
    emailTemplates: MessageTemplate[];
    whatsappTemplates: MessageTemplate[];
    phoneScripts: MessageTemplate[];
    socialMessages: MessageTemplate[];
    salesPitch: string;
}

export interface Demographics {
    name: string;
    gender: "Male" | "Female" | "Any"; // Keep generic for personas
    ageRange: string;
    maritalStatus: string;
    children: string;
}

export interface Behavior {
    hobbies: string[];
    interests: string[];
    values: string[];
    worldview: string;
}

export interface BrandMedia {
    brandAffiliates: string[];
    mediaChannels: string[];
}

export interface Psychographics {
    needs: string[];    // External functional problems
    wants: string[];    // Internal emotional desires
    reasonWhy: string;  // The emotional logic
}

export interface Emotional {
    feelings: string;   // About people like us/social circle
    hopes: string;      // Dream outcome
    dreams: string;     // Ideal future vision
    fears: string[];    // What to avoid
}

export interface CustomerPersona {
    demographics: Demographics;
    behavior: Behavior;
    brandMedia: BrandMedia;
    psychographics: Psychographics;
    emotional: Emotional;
}

export interface IndustryPersona {
    id: string;
    industryName: string;          // Primary identifier (e.g., "Manufacturing", "Healthcare")
    industryKeywords: string[];    // Keywords to match (e.g., ["manufacturing", "factory", "production"])
    aiUseCases: AiUseCase[];       // How AI helps this industry
    painPoints: string[];          // Industry-specific challenges
    decisionMakers: string[];      // Typical decision makers (CEO, CTO, etc.)
    buyingCycle: string;           // How this industry typically buys
    commonObjections: ObjectionResponse[];
    templates: PersonaTemplates;
    customerPersona: CustomerPersona; // The human side of the buyer
    createdAt: string;
    updatedAt: string;
}

export type TemplateType = "email" | "whatsapp" | "phone" | "social";

// Mock industry personas for B2B AI Solutions
export const MOCK_INDUSTRY_PERSONAS: IndustryPersona[] = [
    {
        id: "industry-1",
        industryName: "Manufacturing",
        industryKeywords: ["manufacturing", "factory", "production", "industrial", "machinery", "automotive", "electronics manufacturing"],
        aiUseCases: [
            {
                id: "usecase-mfg-1",
                title: "Predictive Maintenance",
                description: "AI analyzes sensor data from equipment to predict failures before they happen, allowing for scheduled maintenance instead of urgent repairs.",
                painPoints: ["Unplanned downtime costs", "Expensive emergency repairs", "Production delays"],
                attachmentName: "Predictive_Maintenance_Case_Study.pdf"
            },
            {
                id: "usecase-mfg-2",
                title: "Quality Control Vision",
                description: "Computer vision systems automatically inspect products on the assembly line to detect defects with higher accuracy than human inspectors.",
                painPoints: ["Quality inconsistencies", "High scrap rates", "Customer returns"]
            }
        ],
        painPoints: [
            "High equipment downtime costs",
            "Quality control inconsistencies",
            "Supply chain disruptions",
            "Labor shortage and skill gaps",
            "Energy cost optimization"
        ],
        decisionMakers: ["Plant Manager", "Operations Director", "CTO", "CEO"],
        buyingCycle: "6-12 months. Requires pilot proof-of-concept, ROI demonstration, and buy-in from operations and IT teams. Often involves procurement and legal review.",
        commonObjections: [
            {
                id: "mfg-obj-1",
                objection: "We've tried AI before and it didn't work",
                response: "I hear that often. Many early AI projects failed because they weren't focused on clear, measurable outcomes. Our approach starts with a specific use case - like predictive maintenance - where we can demonstrate ROI within 90 days. Would you be open to seeing how [Similar Company] reduced their downtime by 35%?"
            },
            {
                id: "mfg-obj-2",
                objection: "Our data is messy and siloed",
                response: "That's actually the norm in manufacturing. Our solution is designed to work with data from multiple sources - PLCs, SCADA, ERP, and even paper logs. We have a data integration layer that connects these systems. Let me show you how we handled this at [Reference Customer]."
            },
            {
                id: "mfg-obj-3",
                objection: "Our operators won't trust AI recommendations",
                response: "Change management is crucial. That's why our system provides explainable AI - operators can see exactly why a recommendation is made. We also start with 'shadow mode' where AI suggests but humans decide. Once operators see the accuracy, they naturally adopt it."
            }
        ],
        templates: {
            emailTemplates: [
                {
                    id: "mfg-email-1",
                    name: "Manufacturing Cold Outreach",
                    subject: "Reducing downtime at [COMPANY]",
                    content: "Hi [NAME],\n\nI noticed [COMPANY] operates in the manufacturing sector. Many of our manufacturing clients were facing similar challenges - unexpected equipment failures, quality inconsistencies, and production bottlenecks.\n\nWe've helped companies like [REFERENCE] achieve:\n• 35% reduction in unplanned downtime\n• 50% fewer quality defects\n• 20% improvement in production throughput\n\nWould you be open to a 15-minute call to explore if AI-driven predictive maintenance could help [COMPANY]?\n\nBest,\n[YOUR_NAME]",
                    isDefault: true
                },
                {
                    id: "mfg-email-2",
                    name: "Manufacturing Follow-up",
                    subject: "Re: AI for Manufacturing at [COMPANY]",
                    content: "Hi [NAME],\n\nFollowing up on my previous note. I wanted to share a quick case study:\n\n[REFERENCE_COMPANY] - a mid-sized manufacturer - was losing $2M/year to unplanned downtime. Within 6 months of implementing our predictive maintenance AI:\n\n✓ Reduced downtime by 40%\n✓ Saved $800K in maintenance costs\n✓ Improved OEE by 15%\n\nWould a brief call next week work to see if we could help [COMPANY] achieve similar results?\n\nBest,\n[YOUR_NAME]",
                    isDefault: false
                }
            ],
            whatsappTemplates: [
                {
                    id: "mfg-wa-1",
                    name: "Manufacturing Quick Follow-up",
                    content: "Hi [NAME], this is [YOUR_NAME] from [OUR_COMPANY]. I recently reached out about reducing equipment downtime with AI at [COMPANY]. Would you have a few minutes to discuss how we've helped manufacturers like [REFERENCE] cut downtime by 35%?",
                    isDefault: true
                }
            ],
            phoneScripts: [
                {
                    id: "mfg-phone-1",
                    name: "Manufacturing Discovery Call",
                    content: "OPENING:\n\"Thanks for taking my call, [NAME]. I'll keep this focused.\"\n\nPOSITIONING:\n\"We work with manufacturers to reduce unplanned downtime and improve quality using AI.\"\n\nDISCOVERY QUESTIONS:\n1. How much does an hour of unplanned downtime cost you?\n2. What's your current approach to maintenance - reactive or scheduled?\n3. How do you currently handle quality control?\n4. What are your biggest production challenges right now?\n5. Who else would need to be involved in evaluating a solution like this?\n\nNEXT STEPS:\n\"Based on what you've shared, I think a demo focused on [SPECIFIC USE CASE] would be valuable. Can we schedule that for next week?\"",
                    isDefault: true
                }
            ],
            socialMessages: [
                {
                    id: "mfg-social-1",
                    name: "LinkedIn - Manufacturing",
                    content: "Hi [NAME], I noticed your work at [COMPANY] in manufacturing. We're helping similar companies reduce equipment downtime by 35%+ with AI-driven predictive maintenance. Would love to connect and share some insights.",
                    isDefault: true
                }
            ],
            salesPitch: "We help manufacturers reduce unplanned downtime by 35% and improve quality by 50% using AI-driven predictive maintenance and computer vision - with measurable ROI within 90 days. Key Benefits: 35% reduction in unplanned downtime, 50% improvement in quality control, 20% increase in production throughput, ROI demonstrated within 90 days"
        },
        customerPersona: {
            demographics: {
                name: "Plant Manager Mike",
                gender: "Male",
                ageRange: "45-55",
                maritalStatus: "Married",
                children: "2 (College age)"
            },
            behavior: {
                hobbies: ["Fishing", "DIY Home Projects", "Watching Sports"],
                interests: ["Process Optimization", "Industry 4.0", "Lean Manufacturing"],
                values: ["Reliability", "Efficiency", "Safety", "Hard Work"],
                worldview: "Pragmatic – if it ain't broke, don't fix it, but if it breaks, fix it for good."
            },
            brandMedia: {
                brandAffiliates: ["Ford", "Carhartt", "Milwaukee Tools", "Siemens"],
                mediaChannels: ["Industry Week", "LinkedIn Manufacturing Groups", "Morning News"]
            },
            psychographics: {
                needs: ["Eliminate surprise breakdowns", "Hit production targets consistently", "Reduce operational costs"],
                wants: ["To be seen as an innovator", "Less stress/weekend calls", "Job security"],
                reasonWhy: "He's tired of firefighting and wants a predictable, smooth-running operation that makes him look good to HQ."
            },
            emotional: {
                feelings: "Proud of his team but frustrated by outdated systems.",
                hopes: "To modernize the plant without disrupting culture.",
                dreams: "Running a 'smart factory' that runs itself.",
                fears: ["Major production halt", "Safety incidents", "Being replaced by automation"]
            }
        },
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: "industry-2",
        industryName: "Healthcare",
        industryKeywords: ["healthcare", "hospital", "clinic", "medical", "pharma", "pharmaceutical", "health tech", "biotech"],
        aiUseCases: [
            {
                id: "usecase-health-1",
                title: "Patient Flow Optimization",
                description: "AI predicts patient influx and optimizes scheduling and resource allocation to reduce wait times.",
                painPoints: ["Long patient wait times", "Inefficient staff allocation"]
            },
            {
                id: "usecase-health-2",
                title: "Medical Image Analysis",
                description: "AI assists radiologists by detecting anomalies in X-rays and MRIs with high precision.",
                painPoints: ["Diagnostic errors", "Radiologist burnout"]
            }
        ],
        painPoints: [
            "Staff burnout and shortage",
            "Administrative overhead",
            "Patient wait times",
            "Diagnostic accuracy",
            "Regulatory compliance (HIPAA)"
        ],
        decisionMakers: ["Chief Medical Officer", "CIO", "CEO", "Clinical Director"],
        buyingCycle: "12-18 months. Heavy emphasis on compliance, security, and clinical validation. Requires pilot with measurable outcomes and often involves committee decision.",
        commonObjections: [
            {
                id: "health-obj-1",
                objection: "What about HIPAA compliance?",
                response: "Great question - compliance is our top priority. We're fully HIPAA compliant, SOC 2 Type II certified, and we can deploy on-premises if needed. All PHI is encrypted at rest and in transit. I can share our security documentation and connect you with our compliance team."
            },
            {
                id: "health-obj-2",
                objection: "Clinicians won't trust AI for patient care",
                response: "That's a valid concern. Our AI is designed to augment clinical decision-making, not replace it. We provide clinical decision support with full explainability - doctors can see the reasoning behind every recommendation. We also have clinical studies showing improved outcomes with our system."
            }
        ],
        templates: {
            emailTemplates: [
                {
                    id: "health-email-1",
                    name: "Healthcare Cold Outreach",
                    subject: "Reducing administrative burden at [COMPANY]",
                    content: "Hi [NAME],\n\nI'm reaching out because many healthcare organizations are struggling with staff burnout and administrative overhead.\n\nWe've helped healthcare providers like [REFERENCE] achieve:\n• 40% reduction in administrative time\n• 25% improvement in patient throughput\n• 30% decrease in documentation errors\n\nAll while maintaining full HIPAA compliance.\n\nWould you be open to a brief call to explore how AI could help [COMPANY] reduce the administrative burden on your clinical staff?\n\nBest,\n[YOUR_NAME]",
                    isDefault: true
                }
            ],
            whatsappTemplates: [
                {
                    id: "health-wa-1",
                    name: "Healthcare Follow-up",
                    content: "Hi [NAME], this is [YOUR_NAME]. Following up on AI solutions for healthcare administrative efficiency. We're HIPAA compliant and have helped similar organizations reduce admin time by 40%. Would you have 15 minutes to discuss?",
                    isDefault: true
                }
            ],
            phoneScripts: [
                {
                    id: "health-phone-1",
                    name: "Healthcare Discovery Call",
                    content: "OPENING:\n\"Thank you for your time, [NAME]. I know how busy healthcare leaders are.\"\n\nPOSITIONING:\n\"We help healthcare organizations reduce administrative burden and improve patient outcomes using AI.\"\n\nDISCOVERY QUESTIONS:\n1. What percentage of your clinical staff's time is spent on documentation?\n2. How are you currently handling patient flow and scheduling?\n3. What are your biggest operational challenges?\n4. How important is reducing staff burnout for your organization?\n5. What compliance or security requirements do you have for new vendors?\n\nHANDLE HIPAA:\n\"We're fully HIPAA compliant, SOC 2 certified, and can deploy on-premises if needed.\"",
                    isDefault: true
                }
            ],
            socialMessages: [
                {
                    id: "health-social-1",
                    name: "LinkedIn - Healthcare",
                    content: "Hi [NAME], I noticed your leadership role at [COMPANY]. We're helping healthcare organizations reduce administrative burden by 40% with AI - all HIPAA compliant. Would love to connect.",
                    isDefault: true
                }
            ],
            salesPitch: "We help healthcare organizations reduce administrative burden by 40% and improve patient outcomes using AI - with full HIPAA compliance and clinical validation. Key Benefits: 40% reduction in administrative time, 25% improvement in patient throughput, Full HIPAA compliance, Clinically validated AI"
        },
        customerPersona: {
            demographics: {
                name: "Dr. Sarah (CMO)",
                gender: "Female",
                ageRange: "40-55",
                maritalStatus: "Married",
                children: "2"
            },
            behavior: {
                hobbies: ["Running/Yoga", "Reading Medical Journals", "Family Time"],
                interests: ["Patient Care Quality", "Medical Innovation", "Work-Life Balance"],
                values: ["Empathy", "Precision", "Integrity", "Care"],
                worldview: "Patient-first. Technology should help us care, not get in the way."
            },
            brandMedia: {
                brandAffiliates: ["Apple", "Mayo Clinic", "Cleveland Clinic", "Peloton"],
                mediaChannels: ["HBR", "NEJM", "Medical Conferences", "LinkedIn"]
            },
            psychographics: {
                needs: ["Reduce staff burnout", "Improve patient outcomes", "Maintain compliance cost-effectively"],
                wants: ["More time with patients", "Less paperwork", "Recognition for quality of care"],
                reasonWhy: "She went into medicine to help people, not to be a data entry clerk."
            },
            emotional: {
                feelings: "Overwhelmed by admin tasks, worried about her team's mental health.",
                hopes: "To lead a hospital that is efficient and compassionate.",
                dreams: "A healthcare system where doctors can just be doctors.",
                fears: ["Medical errors", "Data breaches", "Losing good staff to burnout"]
            }
        },
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: "industry-3",
        industryName: "Financial Services",
        industryKeywords: ["finance", "banking", "insurance", "fintech", "investment", "wealth management", "credit", "lending"],
        aiUseCases: [
            {
                id: "usecase-fin-1",
                title: "Fraud Detection",
                description: "Real-time analysis of transaction patterns to identify and block fraudulent activity with minimal false positives.",
                painPoints: ["Fraud losses", "Customer trust issues"]
            },
            {
                id: "usecase-fin-2",
                title: "Risk Assessment",
                description: "AI models analyze credit risk using traditional and alternative data sources for more accurate lending decisions.",
                painPoints: ["Bad debt", "Slow loan approval process"]
            }
        ],
        painPoints: [
            "Rising fraud losses",
            "Compliance complexity",
            "Customer experience expectations",
            "Legacy system integration",
            "Data security concerns"
        ],
        decisionMakers: ["CTO", "Chief Risk Officer", "Chief Digital Officer", "CEO"],
        buyingCycle: "6-12 months. Security and compliance are paramount. Requires IT security review, risk assessment, and often board-level approval for enterprise deals.",
        commonObjections: [
            {
                id: "fin-obj-1",
                objection: "How do you handle data security?",
                response: "Security is embedded in everything we do. We're SOC 2 Type II certified, can deploy in your private cloud, and all data is encrypted with bank-grade AES-256. We've passed security reviews at [Major Bank Names]. Happy to share our security documentation and schedule a call with our CISO."
            },
            {
                id: "fin-obj-2",
                objection: "We have regulatory concerns",
                response: "We understand financial services is heavily regulated. Our AI is designed with explainability built-in so you can demonstrate to regulators exactly how decisions are made. We've helped clients pass OCC and CFPB audits. Let me connect you with one of our compliance experts."
            }
        ],
        templates: {
            emailTemplates: [
                {
                    id: "fin-email-1",
                    name: "Financial Services Outreach",
                    subject: "Reducing fraud losses at [COMPANY]",
                    content: "Hi [NAME],\n\nI'm reaching out because fraud losses continue to rise across financial services, with many institutions struggling to keep pace with sophisticated attacks.\n\nWe've helped financial institutions like [REFERENCE] achieve:\n• 60% improvement in fraud detection\n• 80% reduction in false positives\n• 40% faster claim processing\n\nAll with full regulatory compliance and explainable AI.\n\nWould you be open to a brief call to explore how AI could strengthen [COMPANY]'s fraud defenses?\n\nBest,\n[YOUR_NAME]",
                    isDefault: true
                }
            ],
            whatsappTemplates: [
                {
                    id: "fin-wa-1",
                    name: "Financial Services Follow-up",
                    content: "Hi [NAME], this is [YOUR_NAME]. Following up on AI-powered fraud detection. We've helped similar institutions reduce fraud losses by 60% while cutting false positives. Would you have time for a brief call?",
                    isDefault: true
                }
            ],
            phoneScripts: [
                {
                    id: "fin-phone-1",
                    name: "Financial Services Discovery",
                    content: "OPENING:\n\"Thanks for taking my call, [NAME]. I'll be respectful of your time.\"\n\nPOSITIONING:\n\"We help financial institutions reduce fraud and automate compliance using AI.\"\n\nDISCOVERY QUESTIONS:\n1. What's your current fraud detection approach?\n2. How much are you losing to fraud annually?\n3. What's your false positive rate?\n4. How are you handling regulatory compliance today?\n5. What are your data security requirements for vendors?\n\nSECURITY ASSURANCE:\n\"We're SOC 2 Type II certified and can deploy in your private cloud.\"",
                    isDefault: true
                }
            ],
            socialMessages: [
                {
                    id: "fin-social-1",
                    name: "LinkedIn - Financial Services",
                    content: "Hi [NAME], I noticed your role at [COMPANY]. We're helping financial institutions reduce fraud losses by 60% with AI - fully compliant and explainable. Would love to connect and share insights.",
                    isDefault: true
                }
            ],
            salesPitch: "We help financial institutions reduce fraud losses by 60% and automate compliance using explainable AI - with bank-grade security and regulatory audit trails. Key Benefits: 60% improvement in fraud detection, 80% reduction in false positives, Full regulatory compliance, Bank-grade security (SOC 2, AES-256)"
        },
        customerPersona: {
            demographics: {
                name: "Risk Officer Robert",
                gender: "Male",
                ageRange: "40-60",
                maritalStatus: "Married",
                children: "3"
            },
            behavior: {
                hobbies: ["Golf", "Chess", "Reading Financial History"],
                interests: ["Economic Trends", "Cybersecurity", "regulatory policy"],
                values: ["Security", "Stability", "Compliance", "Trust"],
                worldview: "Risk is everywhere; my job is to manage it without stifling growth."
            },
            brandMedia: {
                brandAffiliates: ["Bloomberg", "Financial Times", "Rolex", "Mercedes"],
                mediaChannels: ["WSJ", "CNBC", "Industry Roundtables"]
            },
            psychographics: {
                needs: ["Block fraud instantly", "Avoid regulatory fines", "Protect brand reputation"],
                wants: ["To be the shield of the bank", "Sleep better at night", "Professional advancement"],
                reasonWhy: "He knows one major breach could end his career and damage the bank's trust forever."
            },
            emotional: {
                feelings: "Constantly vigilant, sometimes viewed as 'the department of no'.",
                hopes: "To be seen as a strategic enabler, not just a blocker.",
                dreams: "A perfectly secure system where innovation thrives safely.",
                fears: ["Data breach", "Regulatory scandal", "Missing a sophisticated attack"]
            }
        },
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: "industry-4",
        industryName: "Retail & E-commerce",
        industryKeywords: ["retail", "ecommerce", "e-commerce", "consumer goods", "fashion", "grocery", "supermarket", "marketplace"],
        aiUseCases: [
            {
                id: "usecase-retail-1",
                title: "Demand Forecasting",
                description: "AI anticipates customer demand to optimize inventory levels, preventing stockouts and overstock situations.",
                painPoints: ["Stockouts", "Excess inventory", "Lost sales"]
            },
            {
                id: "usecase-retail-2",
                title: "Personalization",
                description: "Delivers hyper-personalized product recommendations and marketing messages based on individual customer behavior.",
                painPoints: ["Low conversion rates", "Customer churn"]
            }
        ],
        painPoints: [
            "Inventory overstock and stockouts",
            "Customer acquisition costs rising",
            "Competition from marketplaces",
            "Supply chain volatility",
            "Thin profit margins"
        ],
        decisionMakers: ["Chief Digital Officer", "CMO", "VP E-commerce", "CEO"],
        buyingCycle: "3-6 months. Faster decision cycles focused on quick ROI. Often starts with a pilot on specific use case like recommendations or demand forecasting.",
        commonObjections: [
            {
                id: "retail-obj-1",
                objection: "We already have a recommendation engine",
                response: "Many retailers do, but often they're rule-based or use basic collaborative filtering. Our AI uses deep learning to understand complex customer behavior patterns. On average, we improve recommendation click-through by 40% over existing systems. Would a comparison analysis be helpful?"
            },
            {
                id: "retail-obj-2",
                objection: "We're already using [Competitor]",
                response: "That's great - you're already seeing the value of AI. Many of our clients actually use us alongside other solutions for different use cases. Our strength is [SPECIFIC DIFFERENTIATION]. Would it be valuable to explore where we might complement your existing stack?"
            }
        ],
        templates: {
            emailTemplates: [
                {
                    id: "retail-email-1",
                    name: "Retail Outreach",
                    subject: "Reducing stockouts and overstock at [COMPANY]",
                    content: "Hi [NAME],\n\nI'm reaching out because inventory management is one of the biggest P&L drivers in retail - yet many retailers are still using spreadsheets or basic forecasting.\n\nWe've helped retailers like [REFERENCE] achieve:\n• 30% reduction in stockouts\n• 25% decrease in overstock\n• 15% improvement in inventory turnover\n\nWould you be open to a 15-minute call to explore how AI-powered demand forecasting could help [COMPANY]?\n\nBest,\n[YOUR_NAME]",
                    isDefault: true
                }
            ],
            whatsappTemplates: [
                {
                    id: "retail-wa-1",
                    name: "Retail Follow-up",
                    content: "Hi [NAME], this is [YOUR_NAME]. Following up on AI for inventory optimization. We've helped similar retailers reduce stockouts by 30% and overstock by 25%. Would you have time for a quick call?",
                    isDefault: true
                }
            ],
            phoneScripts: [
                {
                    id: "retail-phone-1",
                    name: "Retail Discovery Call",
                    content: "OPENING:\n\"Thanks for your time, [NAME]. I'll keep this focused.\"\n\nPOSITIONING:\n\"We help retailers optimize inventory and personalize customer experience using AI.\"\n\nDISCOVERY QUESTIONS:\n1. How are you currently doing demand forecasting?\n2. What's your stockout and overstock situation like?\n3. How personalized is your customer experience today?\n4. What's your biggest challenge heading into peak season?\n5. What's your typical timeline for new vendor decisions?\n\nNEXT STEPS:\n\"Let me show you a demo focused on [THEIR PAIN POINT].\"",
                    isDefault: true
                }
            ],
            socialMessages: [
                {
                    id: "retail-social-1",
                    name: "LinkedIn - Retail",
                    content: "Hi [NAME], I noticed your role at [COMPANY]. We're helping retailers reduce stockouts by 30% and improve personalization with AI. Would love to connect.",
                    isDefault: true
                }
            ],
            salesPitch: "We help retailers reduce stockouts by 30% and increase revenue by 20% through AI-powered demand forecasting and personalization - with fast time-to-value. Key Benefits: 30% reduction in stockouts, 25% decrease in overstock, 20% improvement in personalization revenue, Fast implementation (4-6 weeks)"
        },
        customerPersona: {
            demographics: {
                name: "E-commerce Director Emma",
                gender: "Female",
                ageRange: "30-45",
                maritalStatus: "Single/Married",
                children: "1 or None"
            },
            behavior: {
                hobbies: ["Travel", "Social Media", "Shopping Trends"],
                interests: ["Customer Experience", "Digital Marketing", "Tech Trends"],
                values: ["Innovation", "Speed", "Customer Centricity", "Creativity"],
                worldview: "The customer is king, and speed is everything. Adapt or die."
            },
            brandMedia: {
                brandAffiliates: ["Shopify", "Nike", "Vogue Business", "Apple"],
                mediaChannels: ["TechCrunch", "Instagram", "Norfolds", "Retail Dive"]
            },
            psychographics: {
                needs: ["Increase conversion rates", "Personalize at scale", "Beat competitors"],
                wants: ["To be a market leader", "Recognition for growth", "Creative freedom"],
                reasonWhy: "She's measured on growth and ROAS. She needs tools that give her an edge."
            },
            emotional: {
                feelings: "Excited by tech but stressed by quarterly targets.",
                hopes: "To create a seamless, magical customer journey.",
                dreams: "Building a brand that customers obsess over.",
                fears: ["Falling behind trends", "Site crashes", "Bad customer reviews"]
            }
        },
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    }
];

// Storage key for industry personas
export const PERSONA_STORAGE_KEY = "crm_industry_personas";

// Helper to get personas from localStorage
export function getStoredPersonas(): IndustryPersona[] {
    const stored = localStorage.getItem(PERSONA_STORAGE_KEY);
    if (stored) {
        return JSON.parse(stored);
    }
    // Return mock personas on first load
    localStorage.setItem(PERSONA_STORAGE_KEY, JSON.stringify(MOCK_INDUSTRY_PERSONAS));
    return MOCK_INDUSTRY_PERSONAS;
}

// Helper to save personas to localStorage
export function savePersonas(personas: IndustryPersona[]) {
    localStorage.setItem(PERSONA_STORAGE_KEY, JSON.stringify(personas));
}

// Helper to match a lead to an industry persona based on company industry
export function matchLeadToPersona(industry: string, personas: IndustryPersona[]): IndustryPersona | null {
    const industryLower = industry.toLowerCase();

    for (const persona of personas) {
        // Check industry name
        if (industryLower.includes(persona.industryName.toLowerCase()) ||
            persona.industryName.toLowerCase().includes(industryLower)) {
            return persona;
        }

        // Check industry keywords
        const keywordMatch = persona.industryKeywords.some(keyword =>
            industryLower.includes(keyword.toLowerCase()) ||
            keyword.toLowerCase().includes(industryLower)
        );

        if (keywordMatch) {
            return persona;
        }
    }

    return null;
}

// Legacy types for backwards compatibility
export type Persona = IndustryPersona;
