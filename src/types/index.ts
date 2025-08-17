export interface IApartment {
  id: number;
  price: number;
  rooms: number;
  area: number;
  floor: number;
  totalFloors: number;
};

export type RangeInputKey = 'price' | 'area';

export type SortKey = RangeInputKey | 'floor' | 'id';

export type SortOrder = 'asc' | 'desc';

export interface ISort {
  sortKey: SortKey;
  sortOrder: SortOrder;
};

export interface IFilterCommon {
  minPrice: number;
  maxPrice: number;
  minArea: number;
  maxArea: number;
};

export interface IFilter extends IFilterCommon {
  roomCount: number;
};

export interface IFilterAvailableValues extends IFilterCommon {
  roomCountAvailable: number[];
};

export interface ITableColumn {
  title: string;
  sortKey?: SortKey;
  width?: string;
};

export interface IRangeInputProps {
  title?: string;
  rangeValues: number[];
  min?: number;
  max?: number;
  disabled?: boolean;
  isDecimal?: boolean;
};

export interface IRadioButtonGroupOption {
  label: string | number;
  value: number;
  disabled?: boolean;
};

export interface IRadioButtonGroupProps {
  options: IRadioButtonGroupOption[];
  disabled?: boolean;
};

export type ButtonTheme = 'primary' | 'secondary' | 'transparent';

export interface IButtonProps {
  ariaLabel?: string;
  disabled?: boolean;
  theme?: ButtonTheme;
};

export interface IApartmentCard {
  id: number;
  title: string;
  area: string;
  floor: number;
  totalFloors: number;
  price: string;
}