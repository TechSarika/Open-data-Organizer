export type Category = 'Health' | 'Education' | 'Economy' | 'Environment' | 'Infrastructure' | 'Population' | 'Justice' | 'Agriculture';
export type DataFormat = 'CSV' | 'JSON' | 'XML' | 'Excel';
export type DataSource = 'data.gov' | 'Census Bureau' | 'WHO' | 'World Bank' | 'Local Portals';
export type LocationLevel = 'National' | 'State-level' | 'City-level';

export interface Dataset {
  id: string;
  title: string;
  description: string;
  category: Category;
  format: DataFormat;
  source: DataSource;
  lastUpdated: string;
  rowCount: number;
  columnCount: number;
  location: LocationLevel;
  publisher: string;
  timePeriod: string;
  license: string;
  tags: string[];
  isNew?: boolean;
}

export interface KPI {
  label: string;
  value: string;
  change?: string;
  icon: string;
}

export interface ChartData {
  name: string;
  value: number;
  [key: string]: any;
}

export interface SourceStatus {
  name: DataSource;
  lastFetched: string;
  status: 'Active' | 'Delayed';
  nextUpdate: string;
}
