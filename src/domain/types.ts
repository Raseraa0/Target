export interface Tracker {
  id: string;
  name: string;
  color: string;
  order: number;
  active: boolean;
}

export interface Subcategory {
  id: string;
  trackerId: string;
  name: string;
  order: number;
  active: boolean;
}

export interface Status {
  id: string;
  subcategoryId: string;
  label: string;
  color: string;
  order: number;
}

export interface DailyEntry {
  id: string;
  date: string;
  subcategoryId: string;
  statusId: string;
}

export interface DailyComment {
  date: string;
  text: string;
}

export interface ApplicationExport {
  version: 1;
  exportedAt: string;
  data: {
    trackers: Tracker[];
    subcategories: Subcategory[];
    statuses: Status[];
    entries: DailyEntry[];
    comments: DailyComment[];
  };
}
