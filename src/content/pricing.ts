// Draft subscription model for the internal /pricing page. Numbers and the
// feature allocation are a proposal under review, not a published offer:
// the page is unlinked and marked noindex. Labels come from the locale files
// under `pricing.*`; this file only holds structure and prices.

export type PlanId = 'clarity' | 'flow' | 'control';

export interface Plan {
  id: PlanId;
  monthlyPrice: number;
  highlighted: boolean;
}

export const PLANS: readonly Plan[] = [
  { id: 'clarity', monthlyPrice: 49, highlighted: false },
  { id: 'flow', monthlyPrice: 99, highlighted: true },
  { id: 'control', monthlyPrice: 249, highlighted: false },
];

// Cell values: true = included, false = not available, 'addon' = bookable
// as a paid module on that plan (price in ADDONS).
export type Cell = boolean | 'addon';

export interface FeatureRow {
  id: string;
  cells: Record<PlanId, Cell>;
}

export interface FeatureGroup {
  id: string;
  rows: FeatureRow[];
}

const all = { clarity: true, flow: true, control: true } as const;
const fromFlow = { clarity: false, flow: true, control: true } as const;
const controlOnly = { clarity: false, flow: false, control: true } as const;

export const FEATURE_GROUPS: readonly FeatureGroup[] = [
  {
    id: 'core',
    rows: [
      { id: 'properties', cells: all },
      { id: 'tasks', cells: all },
      { id: 'recurring', cells: all },
      { id: 'calendar', cells: all },
      { id: 'dailyPlan', cells: all },
      { id: 'staff', cells: all },
      { id: 'mobileOffline', cells: all },
      { id: 'photosNotes', cells: all },
      { id: 'comments', cells: all },
      { id: 'languages', cells: all },
      { id: 'twoFactor', cells: all },
    ],
  },
  {
    id: 'coordination',
    rows: [
      { id: 'push', cells: fromFlow },
      { id: 'qrFaults', cells: fromFlow },
      { id: 'meters', cells: fromFlow },
      { id: 'pdfReports', cells: fromFlow },
      { id: 'clientPortal', cells: fromFlow },
      { id: 'tenantPortal', cells: fromFlow },
      { id: 'absences', cells: fromFlow },
      { id: 'serviceCategories', cells: fromFlow },
      { id: 'assets', cells: fromFlow },
      { id: 'waste', cells: { clarity: 'addon', flow: true, control: true } },
    ],
  },
  {
    id: 'control',
    rows: [
      { id: 'winter', cells: { clarity: 'addon', flow: 'addon', control: true } },
      { id: 'keys', cells: { clarity: 'addon', flow: 'addon', control: true } },
      { id: 'timeTracking', cells: controlOnly },
      { id: 'payrollReports', cells: controlOnly },
      { id: 'billing', cells: controlOnly },
      { id: 'confidentialTasks', cells: controlOnly },
      { id: 'pdfSecurity', cells: controlOnly },
      { id: 'teamLead', cells: controlOnly },
      { id: 'auditLog', cells: controlOnly },
    ],
  },
];

export interface Addon {
  id: 'winter' | 'keys' | 'waste';
  monthlyPrice: number;
  // Plans on which the module is bookable; included on the others.
  availableOn: PlanId[];
}

// One price per module regardless of plan (the earlier draft priced the
// same module higher on Flow, which penalises an upgrade).
export const ADDONS: readonly Addon[] = [
  { id: 'winter', monthlyPrice: 29, availableOn: ['clarity', 'flow'] },
  { id: 'keys', monthlyPrice: 19, availableOn: ['clarity', 'flow'] },
  { id: 'waste', monthlyPrice: 19, availableOn: ['clarity'] },
];

export const CURRENCY = 'EUR';
