
import { Assessment, PhishingType } from './types';

export const ASSESSMENTS: Assessment[] = [
  // --- CATEGORY 1: MULTIPLE CHOICE (1-5) ---
  {
    id: 1,
    category: 'Social Engineering Triggers',
    type: 'mcq',
    question: 'Social engineering is a psychological attack. According to the webinar, which set of triggers are commonly used to manipulate people?',
    choices: [
      'Logical reasoning and technical updates',
      'Urgency, fear, trust, and curiosity',
      'Password complexity and encryption'
    ],
    correctAnswer: 'Urgency, fear, trust, and curiosity',
    justification: 'Slide 3: Attackers leverage human triggers like urgency, fear, and trust to make people act before they think.'
  },
  {
    id: 2,
    category: 'The Phishing Lifecycle',
    type: 'mcq',
    question: 'In the 5-step Phishing Lifecycle, what happens during the "Catch" phase?',
    choices: [
      'The attacker picks a mass or specific target',
      'Information is stolen or malware is installed',
      'The fake message is sent to the victim'
    ],
    correctAnswer: 'Information is stolen or malware is installed',
    justification: 'Slide 6: The "Catch" phase is when the attacker successfully steals data or compromises the system.'
  },
  {
    id: 3,
    category: 'Why Cybersecurity Matters',
    type: 'mcq',
    question: 'Why is phishing awareness critical for our team according to the webinar slides?',
    choices: [
      '90% of data breaches start with a phishing email',
      'Phishing is now a thing of the past thanks to AI',
      'It helps us save money on software licenses'
    ],
    correctAnswer: '90% of data breaches start with a phishing email',
    justification: 'Slide 7: Statistics show that almost all breaches begin with a phishing attempt, making employees the first line of defense.'
  },
  {
    id: 4,
    category: 'Phishing Evolution',
    type: 'mcq',
    question: 'Which period in phishing history introduced highly targeted "Spear Phishing" and social media scams?',
    choices: [
      '1990s (AOL Era)',
      '2010s',
      'Now (AI Era)'
    ],
    correctAnswer: '2010s',
    justification: 'Slide 5: The 2010s marked the pivot to more sophisticated and personalized spear phishing attacks.'
  },
  {
    id: 5,
    category: 'Response Behavior',
    type: 'mcq',
    question: 'If you receive a suspicious message and are unsure if it is legitimate, what is the best recommended action?',
    choices: [
      'Download the attachment to check for viruses',
      'Reply to the email and ask the sender for ID',
      'Confirm through another channel and report it to IT'
    ],
    correctAnswer: 'Confirm through another channel and report it to IT',
    justification: 'Slide 10: Always think before clicking. Verify via another channel and report suspicious messages immediately.'
  },

  // --- CATEGORY 2: TRUE OR FALSE (6-10) ---
  {
    id: 6,
    category: 'Social Engineering',
    type: 'tf',
    statement: 'A "Psychological Attack" manipulates people into giving info or access by exploiting emotions rather than technical bugs.',
    correctAnswer: true,
    justification: 'Slide 3: Social engineering is primarily about human manipulation, not software hacking.'
  },
  {
    id: 7,
    category: 'Types of Phishing',
    type: 'tf',
    statement: '"Smishing" refers to voice-based phishing calls used to trick victims into sharing login codes.',
    correctAnswer: false,
    justification: 'Slide 8: Smishing is specifically scams via text messages (SMS); Vishing is for voice calls.'
  },
  {
    id: 8,
    category: 'The Lifecycle',
    type: 'tf',
    statement: 'The webinar states that if you stop the phishing lifecycle at Step 2 (Hook) or Step 3 (Bait) — you win.',
    correctAnswer: true,
    justification: 'Slide 6: Breaking the chain early prevents any data theft (Catch) or damage from occurring.'
  },
  {
    id: 9,
    category: 'Spotting Indicators',
    type: 'tf',
    statement: 'Grammar and spelling errors are a common "Red Flag" because professional institutions typically review their communications.',
    correctAnswer: true,
    justification: 'Slide 9: Poor grammar, spelling, and generic greetings are classic indicators of a phishing attempt.'
  },
  {
    id: 10,
    category: 'Security Best Practices',
    type: 'tf',
    statement: 'Multi-factor authentication (MFA) is optional and not recommended when using strong, unique passwords.',
    correctAnswer: false,
    justification: 'Slide 10: Enabling MFA is a core recommendation to add an extra layer of security beyond just passwords.'
  },

  // --- CATEGORY 3: EMAIL IDENTIFICATION (11-15) ---
  {
    id: 11,
    category: 'HR / Administration Simulation',
    type: 'email',
    emailData: {
      from: 'HR Administration <payroll-notices@internal-hr-portal.co>',
      subject: 'URGENT: Annual Benefit Enrollment Period Ending',
      body: 'Dear Valued Associate,\n\nOur records indicate that you have not yet completed your mandatory benefit enrollment for the upcoming fiscal year. Per company policy, all employees must validate their healthcare and retirement selections to avoid a lapse in coverage.\n\nDue to a recent update in our backend systems, some previous submissions were not correctly logged. Please click the secure link below to access the enrollment dashboard and finalize your choices before the 5:00 PM deadline today. Failure to do so will result in a reset to default "Basic" coverage with no secondary beneficiaries.\n\n[Link: Access Secure Enrollment Portal]\n\nThank you for your prompt attention to this matter.\n\nBest Regards,\n\nThe Human Resources Benefits Team\nExtension: 4492 | hr-benefits@company.com\nCorporate Headquarters | Floor 12\n\nConfidentiality Notice: This email and any files transmitted with it are confidential and intended solely for the use of the individual or entity to whom they are addressed.',
      isPhishing: true,
      flags: [
        { id: 'domain', label: 'Suspicious Domain (.co instead of .com)' },
        { id: 'urgency', label: 'Artifical deadline pressure' },
        { id: 'greeting', label: 'Generic Greeting ("Valued Associate")' }
      ],
      links: [
        { text: 'Access Secure Enrollment Portal', actualUrl: 'https://internal-hr-portal.co/auth/enrollment-update' }
      ]
    },
    correctAnswer: 'Phishing',
    justification: 'Uses Slide 9 indicators: Urgent tone ("Act now or lose access!"), Generic greeting, and suspicious link/domain.'
  },
  {
    id: 12,
    category: 'Accounting / Finance Simulation',
    type: 'email',
    emailData: {
      from: 'Accounting Department <finance-invoices@company.com>',
      subject: 'Monthly Expense Reimbursement - Approval Required',
      body: 'Hello,\n\nI have reviewed the travel expenses submitted for your client meetings last week. All receipts appear to be in order and the total matches the project budget allocations.\n\nPlease log into the internal Expense Management System through the company intranet to provide your final digital signature so we can release the payment in the next Friday cycle.\n\n[Link: https://intranet.company.com/finance/expenses]\n\nIf you have any questions regarding the line items, please feel free to reach out to me directly at extension 1102.\n\nRegards,\n\nSarah Jenkins\nSenior Accountant | Finance & Accounting\ncompany.com | Office 302',
      isPhishing: false,
      flags: [],
      links: [
        { text: 'https://intranet.company.com/finance/expenses', actualUrl: 'https://intranet.company.com/finance/expenses' }
      ]
    },
    correctAnswer: 'Legitimate',
    justification: 'Uses a verified internal domain, directs to a known intranet URL, and has a professional, calm tone.'
  },
  {
    id: 13,
    category: 'Recruitment Simulation',
    type: 'email',
    emailData: {
      from: 'Talent Acquisition <recruitment-global-hr@talent-verify.net>',
      subject: 'Interview Schedule: Internal Referral Opportunity #8821',
      body: 'Hi there,\n\nFollowing your recent interest in the Senior Systems Engineer opening, we would like to invite you to a preliminary screening with the hiring manager. We are impressed with your performance metrics and believe you would be an excellent fit for the expanding Infrastructure team.\n\nTo view the candidate brief and confirm your availability for a 30-minute Teams call on Thursday, please click the link below to download the project description document.\n\n[Link: Download Candidate_Brief_#8821.zip]\n\nWe look forward to discussing your potential growth within the organization.\n\nBest,\n\nMarcus Vane\nGlobal Recruitment Lead\nrecruitment-team@talent-verify.net\n\n*This message was intended for internal distribution only.*',
      isPhishing: true,
      flags: [
        { id: 'sender', label: 'External domain for internal recruitment' },
        { id: 'link', label: 'Unexpected Attachment via link' }
      ],
      links: [
        { text: 'Download Candidate_Brief_#8821.zip', actualUrl: 'http://talent-verify.net/files/DL/Candidate_Brief_8821_EXE_installer.zip' }
      ]
    },
    correctAnswer: 'Phishing',
    justification: 'Slide 9 indicator: Unexpected attachments/links. Also uses an external .net domain for internal recruitment.'
  },
  {
    id: 14,
    category: 'Administration Simulation',
    type: 'email',
    emailData: {
      from: 'Office Services <badge-support@office-admin-secure.com>',
      subject: 'ACTION REQUIRED: Building Access Re-validation for Q4',
      body: 'Attention Staff,\n\nDue to physical security upgrades at our office campus, all building access badges must be digitally re-validated. Failure to complete this step by Friday will result in a temporary suspension of your badge access, requiring you to check in with building security for entry.\n\nPlease click the button below to sign in with your corporate credentials and confirm your active status.\n\n[Link: Re-validate Access Badge]\n\nThank you for your cooperation.\n\nFacilities Management Team\nExtension 4410',
      isPhishing: true,
      flags: [
        { id: 'sender', label: 'Fake administrative domain' },
        { id: 'urgency', label: 'Threat of deactivated access' }
      ],
      links: [
        { text: 'Re-validate Access Badge', actualUrl: 'http://office-admin-secure.com/auth/badge-verify-login' }
      ]
    },
    correctAnswer: 'Phishing',
    justification: 'Classic Social Engineering (Slide 3): Posing as Administration to create a "locked out" fear trigger.'
  },
  {
    id: 15,
    category: 'Admin / HR Simulation',
    type: 'email',
    emailData: {
      from: 'HR Benefits <hr-benefits@company.com>',
      subject: 'Reminder: Open Enrollment FAQ Document',
      body: 'Dear Colleagues,\n\nWe would like to remind everyone that the open enrollment period is currently active. To help answer common questions, the HR team has prepared an updated FAQ document on our internal SharePoint site.\n\nYou can access the guide here: [Link: https://intranet.company.com/hr/benefits-faq-2024]\n\nIf you have already completed your enrollment, no further action is required.\n\nBest regards,\n\nThe HR Benefits Team\ncompany.com',
      isPhishing: false,
      flags: [],
      links: [
        { text: 'https://intranet.company.com/hr/benefits-faq-2024', actualUrl: 'https://intranet.company.com/hr/benefits-faq-2024' }
      ]
    },
    correctAnswer: 'Legitimate',
    justification: 'Uses internal company.com domain and directs to a legitimate internal SharePoint URL without artificial urgency.'
  }
];

export const TIMELINE_DATA = [
  {
    year: '1995',
    title: 'AOL Era Beginnings',
    description: 'The first recorded phishing attack targets AOL users via fake billing messages to steal credit card info.',
    icon: 'MailWarning'
  },
  {
    year: '2004',
    title: 'Financial Boom',
    description: 'Cybercriminals shift focus to major online banking platforms, leading to the first massive credential theft campaigns.',
    icon: 'Landmark'
  },
  {
    year: '2013',
    title: 'The Spear Phishing Pivot',
    description: 'Attackers move from "Spray and Pray" to highly targeted attacks aimed at specific corporate departments.',
    icon: 'Target'
  },
  {
    year: '2024',
    title: 'AI & Hyper-Realism',
    description: 'Generative AI is used to create human-like phishing content and realistic voice clones for deepfake attacks.',
    icon: 'Bot'
  }
];

export const LIFECYCLE_STEPS = [
  { id: 1, label: 'Planning', safe: true },
  { id: 2, label: 'Hook', safe: true },
  { id: 3, label: 'Bait', safe: true },
  { id: 4, label: 'Catch', safe: false },
  { id: 5, label: 'Damage', safe: false }
];

export const MATCHING_DATA: PhishingType[] = [
  { id: 'vishing', term: 'Vishing', definition: 'Phishing attempts conducted via voice calls or VoIP to build trust.' },
  { id: 'smishing', term: 'Smishing', definition: 'Phishing attacks sent through SMS/text messages to mobile devices.' },
  { id: 'whaling', term: 'Whaling', definition: 'Highly targeted phishing directed at C-level corporate executives.' },
  { id: 'spear', term: 'Spear Phishing', definition: 'Personalized phishing aimed at a specific individual, group, or company.' }
];
