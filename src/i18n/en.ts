import legal from './legal/en';

export default {
  common: {
    brand: 'Abrax',
    example: 'Example',
    exampleNote: 'Sample data. The property, employee and job are fictional.',
    uiLanguageNote: 'Interface shown in German; the English view has the same layout.',
    imagePending: 'Product view to follow. The description tells you what you see here.',
    enlarge: 'Enlarge view',
    close: 'Close',
    learnMore: 'Learn more',
    skipToContent: 'Skip to content',
    required: 'Required',
    requiredHint: '* Required fields',
  },
  cta: {
    primary: 'Join the waiting list',
    primaryShort: 'Join the waiting list',
    secondaryShowcase: 'See how Abrax works',
    demo: 'Request a demo',
  },
  meta: {
    home: {
      title: 'Abrax: Software for property maintenance teams',
      description:
        'Assign work from the office, document it on site with photos, even without a signal. Abrax for caretaking, building services and winter service companies.',
    },
    feature: {
      title: '{{view}}: Abrax for property maintenance teams',
    },
    pricing: {
      title: 'Pricing (draft): Abrax',
      description: 'Internal draft of the Abrax subscriptions.',
    },
    contact: {
      title: 'Contact and demo request: Abrax',
      description: 'Ask us anything about Abrax or request a demo for your company.',
    },
    about: {
      title: 'About Abrax',
      description: 'Why Abrax exists and who we build it for.',
    },
    legal: {
      privacyPolicy: 'Privacy Policy: Abrax',
      termsOfService: 'Terms of Service: Abrax',
      cookiePolicy: 'Cookie Policy: Abrax',
      gdpr: 'GDPR: Abrax',
      deleteAccount: 'Delete your account: Abrax',
    },
  },
  nav: {
    features: 'Features',
    howItWorks: 'How it works',
    faq: 'FAQ',
    contact: 'Contact',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    language: 'Language',
    mainNavigation: 'Main navigation',
  },
  hero: {
    eyebrow: 'Software for property maintenance teams',
    headline: "See who's on each job and what's already done.",
    subheading:
      'Assign work from the office. Your team adds photos and notes on site, even without a signal.',
    note: 'Currently in a closed test phase with selected companies.',
    imageAlt: "Abrax web view with today's jobs, their status and the assigned team members",
  },
  story: {
    headline: 'The job is in the calendar. The photo is in a chat. Who has the key?',
    paragraphs: [
      'Abrax started with one real case: a caretaking company running seven different tools, for one-off jobs, recurring tasks, checklists, time tracking, waste collection, staff administration and winter service coordination. None of them knew about the others.',
      'The person planning in the office needs the overview. The person on site needs the job on their phone and wants to close it with two photos. Abrax joins both in one tool, which we tested in day-to-day operations throughout 2026.',
    ],
    signature: 'Radu Sighencea, co-founder of Abrax',
  },
  showcase: {
    eyebrow: 'The product',
    headline: 'See Abrax through the questions you ask every day',
    intro:
      'Each view answers one question from daily operations. Pick a view, enlarge it or share its direct link.',
    tabsLabel: 'Product views',
    moreViews: 'More views',
    whatYouSee: 'What you see here',
    shareLink: 'Direct link to this view',
    linkCopied: 'Link copied',
    views: {
      dashboard: {
        tab: 'Dashboard',
        question: "What's still open today?",
        explanation:
          "The dashboard shows today's jobs across all properties: what is done, what is overdue and who is working on what.",
        caption: "Web view: today's jobs with status and responsibility.",
        alt: "Abrax dashboard with today's jobs, status and assigned team members",
        points: [
          'Open and overdue jobs at a glance',
          'Status of every job with the responsible team member',
          'Absent team members and their substitutes',
        ],
      },
      planning: {
        tab: 'Planning',
        question: 'Who takes the next inspection?',
        explanation:
          'Recurring inspections and one-off jobs are assigned in the office to a team member and a property. The team member sees the job in the daily plan on their phone.',
        caption: 'Web view: assigning a recurring inspection.',
        alt: 'Abrax form assigning a recurring task to a team member',
        points: [
          'Recurring tasks with fixed or custom intervals',
          'One-off special jobs with due date and priority',
          'Daily plan per team member with jobs, bins and winter service',
        ],
      },
      winter: {
        tab: 'Winter service',
        question: 'When was the pavement last cleared?',
        explanation:
          'Every winter service visit is recorded with time, amount of de-icing material and photos before and after the work. That is your evidence when someone asks.',
        caption: 'Web view: completed winter service visit with time, de-icing amount and photo.',
        alt: 'Abrax winter service visit with timestamp, de-icing material in kilograms and photos',
        points: [
          'Visits per property with date and time',
          'De-icing material in kilograms, photos before and after',
          'Winter report as PDF for the client',
        ],
      },
      keys: {
        tab: 'Keys',
        question: 'Who has the key?',
        explanation:
          'Monday, 7:30 am. Your employee is standing in front of a locked door. In Abrax you see who last took the key and when it was returned. Handovers run in the app via NFC.',
        caption: 'Mobile view: key with checkout and return history.',
        alt: 'Abrax app showing a key with its checkout and return history',
        points: [
          'Register keys per property with an NFC tag',
          'Check out, return and lend in the app, with history',
          'History visible in the office',
        ],
      },
      mobile: {
        tab: 'On site, offline',
        question: 'What happens in the basement without a signal?',
        explanation:
          'The app loads the jobs while there is a signal. In the basement your employee still completes the job, with photos and notes. As soon as the phone is back online, the app uploads everything. Only then does the office see the completion.',
        caption: 'Mobile view: job in offline mode with pending sync.',
        alt: 'Abrax app in offline mode with a job and a notice about pending changes',
        points: [
          'Jobs, daily plan and properties are available offline once loaded',
          'Completions, photos and meter readings are stored on the device',
          'The app shows how many changes are still waiting to upload',
        ],
      },
      report: {
        tab: 'Reports',
        question: 'What can I send the client?',
        explanation:
          'From the documented visits Abrax generates a PDF: property report, winter report or proof of service with photos. Photos inside the PDF are protected by an access code.',
        caption: 'Winter report PDF generated by Abrax, with sample data.',
        alt: 'PDF report generated by Abrax with completed jobs and photos',
        points: [
          'Property report, winter report and proof of service as PDF',
          'Timestamped photos, protected by an access code',
          'Sent by e-mail directly from Abrax',
        ],
      },
      property: {
        tab: 'Property',
        question: 'What was last done at this property?',
        explanation:
          'The property file brings everything about one site together: open and completed jobs, contacts, documents, meters, faults, bins and photos.',
        caption: 'Web view: property file, Work tab with the jobs at the property.',
        alt: 'Abrax property file with tabs for jobs, documents, meters and faults',
        points: [
          'History of all jobs at the property',
          'Contacts, notes and documents on the property',
          'Meters, faults, bins and keys on the property',
        ],
      },
      waste: {
        tab: 'Waste collection',
        question: 'Which bins go out tomorrow?',
        explanation:
          "Abrax knows each property's collection calendar and creates the put-out and bring-back tasks from it. Missed collections are reported.",
        caption: 'Web view: collection calendar with the dates of the selected day.',
        alt: 'Abrax waste bin calendar with collection dates and related tasks',
        points: [
          'Collection calendar per property and bin type',
          'Put-out and bring-back tasks in the daily plan',
          'Notice when a collection is missed',
        ],
      },
      meters: {
        tab: 'Meter readings',
        question: 'Where do I find the last meter reading?',
        explanation:
          'Meter readings are captured at the property with value, date and photo. The history stays on the meter; readings taken offline arrive there after sync.',
        caption: 'Web view: meters at the property with the last recorded reading.',
        alt: 'Abrax meter overview with recorded readings, date and photo',
        points: [
          'Meters per property with type and number',
          'Reading with date and photo, also capturable offline',
          'History for the client in the portal and in the report',
        ],
      },
      fault: {
        tab: 'Damage reporting',
        question: 'How does a tenant report damage?',
        explanation:
          'A QR code at the property opens a reporting form without login. The report shows up with you as a fault on the property and becomes a job for your team, or is forwarded.',
        caption: 'Reporting form in the browser, opened from the QR code at the property.',
        alt: 'Abrax damage report form opened from the QR code at the property',
        points: [
          'Printable QR notice per property',
          'Report without login, with photo',
          'Fault becomes a job or is forwarded',
        ],
      },
    },
  },
  walkthrough: {
    eyebrow: 'How it works',
    headline: 'One job from planning to proof',
    intro:
      'A winter service visit at the Lindenhof residential complex, from assignment in the office to the proof for the client.',
    steps: [
      {
        title: 'Plan in the office',
        text: 'Monday, 6:10 am. Dispatch creates the job "Clear and grit pavement" for the Lindenhof complex and assigns it to Thomas Berger. The job appears in his daily plan immediately.',
        alt: 'Abrax web view: job for the Lindenhof complex being assigned to Thomas Berger',
      },
      {
        title: 'Record the work on site',
        text: 'Thomas opens the job in the app, enters the amount of grit and takes one photo before and one after the work. In the back yard he has no signal: the app stores everything on the phone and uploads it once he is back online.',
        alt: 'Abrax app: winter service job with de-icing material and photos, stored offline',
      },
      {
        title: 'Review the completed job',
        text: 'After the upload the office sees the job as completed, with time, material and photos. If the client asks three weeks later, you send the winter report as a PDF.',
        alt: 'Abrax web view: completed job with photos and the winter report as PDF',
      },
    ],
    offlineNote:
      'Offline means: the app must have loaded the jobs while there was a signal. While the phone is offline, the office does not see changes yet. Creating new properties requires a connection.',
  },
  useCases: {
    eyebrow: 'Specialist workflows',
    headline: 'For the jobs other tools do not know about',
    items: [
      {
        title: 'Winter service',
        text: 'Visits with time, de-icing material and photos. Winter report as PDF.',
        link: 'See winter service',
      },
      {
        title: 'Key handover',
        text: 'Check out and return via NFC in the app, with history.',
        link: 'See key management',
      },
      {
        title: 'Waste collection',
        text: 'Collection calendar per property, put-out and bring-back tasks.',
        link: 'See waste collection',
      },
      {
        title: 'Damage reporting by QR',
        text: 'Tenants report damage without login. The report becomes a job.',
        link: 'See damage reporting',
      },
    ],
    alsoTitle: 'Also in Abrax',
    also: [
      'Time tracking with month-end lock',
      'Meter readings',
      'Client and tenant portal',
      'Absences and substitutes',
      'Documents on the property',
      'German and English',
    ],
  },
  faq: {
    headline: 'Frequently asked questions',
    items: [
      {
        q: 'What happens when I join the waiting list?',
        a: 'We are currently rolling Abrax out to a closed group of companies. You leave your name and e-mail address, and we contact you by e-mail when we invite the next group. There is no cost and no obligation.',
      },
      {
        q: 'Does Abrax work without a signal?',
        a: "The app for your team does, with one condition: jobs, daily plan and properties must be loaded while there is a signal. After that your team can complete jobs, take photos, record meter readings and winter service visits. The app stores everything on the device and uploads it once it is back online. The office sees the changes only after that upload. The office's web view needs an internet connection.",
      },
      {
        q: 'Which devices does my team need?',
        a: 'Your team works with the Abrax app for Android and iOS. During the test phase we give you access to the app. The office uses Abrax in the browser, nothing to install. Key handovers via NFC need a phone with an NFC chip, which most current devices have.',
      },
      {
        q: 'How do my properties and staff get into Abrax?',
        a: 'You create properties with address and contacts. You invite staff by e-mail; they set their own password. Recurring tasks can be imported in bulk. During the test phase we guide the setup personally.',
      },
      {
        q: 'What does my client get to see?',
        a: 'If you wish, your client gets access to the client portal in the browser and sees the jobs, photos and documents of their properties there. Independently of that, you generate a property report, winter report or proof of service as PDF and send it by e-mail.',
      },
      {
        q: 'Can I use Abrax only for winter service or only for waste collection?',
        a: 'Yes. Winter service, waste collection, keys, meters and time tracking are separate areas. You use the ones that fit your company.',
      },
      {
        q: 'Which languages is Abrax available in?',
        a: 'German and English. Every user picks their own language; e-mails and notifications arrive in that language too.',
      },
      {
        q: 'What does Abrax cost?',
        a: 'Use during the test phase is free. We publish prices at the public launch. If you need an estimate for your company before then, ask us via the contact form.',
      },
      {
        q: 'What happens to my data?',
        a: 'Every user can export their data and delete their account themselves. Which data we process and why is set out in the privacy policy.',
      },
    ],
  },
  closing: {
    headline: 'Get to know Abrax during the test phase',
    text: 'Sign up and we will e-mail you when we invite the next group of companies. Or request a demo and we show you Abrax on your own workflows.',
    orDemo: 'Prefer to talk first?',
  },
  waitlist: {
    title: 'Join the waiting list',
    subtitle: 'We invite companies in groups and get in touch by e-mail.',
    form: {
      name: 'Your name',
      namePlaceholder: 'First and last name',
      email: 'E-mail address',
      emailPlaceholder: 'name@company.com',
      platform: 'Which devices does your team use?',
      platforms: {
        android: 'Android',
        ios: 'iOS',
        web: 'Browser',
      },
      submit: 'Sign up',
      sending: 'Sending',
      privacy: 'We use your details only to invite you to the test phase. See the privacy policy for details.',
    },
    successTitle: "You're on the list",
    successMessage:
      'Thank you. We will e-mail you as soon as we invite the next group of companies.',
    gotIt: 'Got it',
    errors: {
      nameMin: 'Please enter your name',
      emailInvalid: 'Please enter a valid e-mail address',
      captchaRequired: 'Please complete the verification',
      emailExists: 'This e-mail address is already on the list',
      platformRequired: 'Please choose at least one option',
      generic: 'That did not work. Please try again.',
    },
  },
  contact: {
    title: 'Contact and demo',
    intro:
      'Want to see Abrax on your own workflows, or have a question? Write to us and we reply by e-mail or call you back.',
    demoTitle: 'How a demo works',
    demoText:
      'You describe your company briefly, we show you Abrax in a video call of about 30 minutes using examples from your daily work. Afterwards you decide whether you want to take part in the test phase.',
    directTitle: 'Direct contact',
    form: {
      name: 'Name',
      company: 'Company',
      email: 'E-mail',
      phone: 'Phone',
      topic: 'Topic',
      topics: {
        demo: 'Request a demo',
        question: 'Question about Abrax',
        pricing: 'Question about pricing',
        other: 'Other',
      },
      message: 'Message',
      messagePlaceholderDemo:
        'For example: type of business, number of staff and properties, which workflows you would like to see.',
      messagePlaceholder: 'Your question or request.',
      consent:
        'By sending, your details are transmitted to us by e-mail to handle your request. See the privacy policy for details.',
      submit: 'Send request',
      sending: 'Sending',
    },
    errors: {
      nameRequired: 'Please enter your name',
      emailInvalid: 'Please enter a valid e-mail address',
      messageRequired: 'Please describe your request briefly',
      sendFailed:
        'The message could not be sent. Please try again or write to us directly at {{email}}.',
      unavailable: 'The form is currently unavailable. Write to us directly at {{email}}.',
    },
    success: {
      title: 'Request received',
      text: 'Thank you. We usually reply by e-mail within two working days.',
      again: 'Send another request',
    },
  },
  pricing: {
    draftBadge: 'Internal draft',
    draftNote:
      'This page is not linked and not released to search engines. Prices, feature allocation and terms are not yet decided.',
    headline: "Your business grows. Your subscription doesn't have to.",
    subheadline:
      'Hire more people. Take on more clients. Manage more properties. Your subscription stays the same until you choose to add more functionality.',
    principles: [
      'Unlimited employees',
      'Unlimited properties',
      'Unlimited clients',
      'You pay for functionality, not headcount',
    ],
    perMonth: 'per month',
    taxNote: 'All prices net, plus statutory VAT, per company.',
    billingNote: 'Cancel monthly. Annual billing and discounts are still open.',
    plans: {
      clarity: {
        name: 'Abrax Clarity',
        headline: 'Know what needs to be done.',
        tagline: 'For more order in the working day.',
        description:
          'Start your morning knowing exactly what is scheduled, what is overdue and what needs your attention.',
        audience: 'For the owner who wants the overview back.',
      },
      flow: {
        name: 'Abrax Flow',
        headline: 'Everyone knows their next move.',
        tagline: 'For smooth collaboration.',
        description:
          'Your team knows where to go, what to do and when. You spend less time chasing updates and answering calls.',
        audience: 'For the growing team with clients who expect evidence.',
      },
      control: {
        name: 'Abrax Control',
        headline: 'Your entire operation under control.',
        tagline: 'For full control over your business.',
        description:
          'A client calls about a job completed three weeks ago. Within seconds you have times, photos and documentation in front of you.',
        audience: 'For the established business with time tracking, payroll and winter service.',
      },
    },
    recommended: 'Most popular (assumption)',
    includesPrevious: 'Everything in {{plan}}, plus:',
    highlights: {
      clarity: [
        'Properties, jobs and recurring tasks',
        'Daily plan and calendar',
        'App with offline mode, photos and notes',
        'Staff management and invitations',
      ],
      flow: [
        'Push notifications',
        'QR damage reporting and fault management',
        'Meter readings and PDF reports',
        'Client and tenant portal',
        'Waste collection included',
        'Absences and substitutes',
      ],
      control: [
        'Winter service and NFC keys included',
        'Time tracking with month-end lock',
        'Payroll reports',
        'Billing of billable jobs',
        'Confidential tasks, protected PDFs, audit log',
      ],
    },
    comparison: {
      headline: 'All features compared',
      feature: 'Feature',
      included: 'Included',
      notIncluded: 'Not included',
      addon: 'As a module',
    },
    groups: {
      core: 'Essentials',
      coordination: 'Collaboration',
      control: 'Control and evidence',
    },
    features: {
      properties: 'Properties with contacts, documents and notes',
      tasks: 'Jobs and special orders',
      recurring: 'Recurring tasks, including custom intervals',
      calendar: 'Calendar',
      dailyPlan: 'Daily plan per team member',
      staff: 'Staff management and invitations',
      mobileOffline: 'App with offline mode',
      photosNotes: 'Photos and notes on the job',
      comments: 'Comments and postponing jobs',
      languages: 'German and English',
      twoFactor: 'Two-factor sign-in',
      push: 'Push notifications',
      qrFaults: 'QR damage reporting and fault management',
      meters: 'Meter readings',
      pdfReports: 'PDF reports (property, winter, proof of service)',
      clientPortal: 'Client portal',
      tenantPortal: 'Tenant portal',
      absences: 'Absences and substitutes',
      serviceCategories: 'Service categories per team member',
      assets: 'Inventory with QR labels',
      waste: 'Waste collection',
      winter: 'Winter service',
      keys: 'NFC key management',
      timeTracking: 'Time tracking with month-end lock',
      payrollReports: 'Payroll reports',
      billing: 'Billing of billable jobs',
      confidentialTasks: 'Confidential tasks',
      pdfSecurity: 'Password-protected PDFs',
      teamLead: 'Team lead role',
      auditLog: 'Audit log',
    },
    addons: {
      headline: 'Modules to add',
      intro:
        'A small company books only what it needs. Each module costs the same on every plan; where it is included, the surcharge does not apply.',
      availableOn: 'Bookable on',
      includedIn: 'Included in',
      names: {
        winter: 'Winter service',
        keys: 'NFC key management',
        waste: 'Waste collection',
      },
    },
    scenarios: {
      headline: 'Worked examples',
      items: [
        {
          title: 'Landscaping company with winter service',
          lines: ['Abrax Clarity €49', 'Winter service module €29'],
          total: '€78 per month',
        },
        {
          title: 'Small caretaking company',
          lines: ['Abrax Clarity €49', 'Waste collection module €19', 'Winter service module €29'],
          total: '€97 per month',
        },
        {
          title: 'Building services company with clients',
          lines: ['Abrax Flow €99', 'Winter service module €29'],
          total: '€128 per month',
        },
      ],
    },
    open: {
      headline: 'Still to decide',
      items: [
        'Allocation of features to the three plans (this draft follows the split from 31 March 2026, extended by the features added since)',
        'Trial after public launch: length and scope (discussed: 10 days with full Control scope)',
        'Annual billing and founding partner discount',
        'Fair-use rule for storage with very many photos and documents',
        'Net or gross prices on the public page',
      ],
    },
    cta: 'Prices are not published yet. We answer questions via the contact form.',
  },
  about: {
    title: 'About Abrax',
    lead: 'Abrax is software for caretaking and building service companies: plan jobs in the office, document them on site, deliver the evidence.',
    whyTitle: 'Why Abrax exists',
    whoTitle: 'Who we build for',
    who: 'For companies with roughly 5 to 50 employees: caretaking, building services, winter service, cleaning, grounds maintenance and property managers with their own team. For the person distributing 30 jobs across several sites, and for the person standing in a basement with a phone.',
    whoSignature: 'Nexhmedin Balija, co-founder of Abrax',
    statusTitle: 'Where we are',
    status:
      'Abrax was tested extensively in day-to-day operations during 2026. We are now rolling it out to a closed group of companies before it becomes publicly available.',
  },
  footer: {
    description:
      'Software for property maintenance teams. Plan jobs, document on site, deliver evidence.',
    product: 'Product',
    company: 'Company',
    legal: 'Legal',
    links: {
      features: 'Features',
      howItWorks: 'How it works',
      faq: 'FAQ',
      pricing: 'Pricing (draft)',
      about: 'About Abrax',
      contact: 'Contact and demo',
      privacyPolicy: 'Privacy Policy',
      termsOfService: 'Terms of Service',
      cookiePolicy: 'Cookie Policy',
      gdpr: 'GDPR',
      deleteAccount: 'Delete account',
    },
    copyright: '© {{year}} Abrax. All rights reserved.',
  },
  languageSwitcher: {
    label: 'Choose language',
    de: 'Deutsch',
    en: 'English',
    deShort: 'DE',
    enShort: 'EN',
  },
  pages: {
    ...legal,
  },
};
