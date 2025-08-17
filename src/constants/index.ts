// Types
import { ITableColumn } from "@/types";

export const commonColumnList: ITableColumn[] = [
  {
    title: "S, м²",
    sortKey: "area",
  },
  {
    title: "Этаж",
    sortKey: "floor",
  },
  {
    title: "Цена, ₽",
    sortKey: "price",
  },
];

export const tableColumnList: ITableColumn[] = [
  {
    title: "Планировка",
    width: '80px',
  },
  {
    title: "Квартира",
    width: '400px',
  },
  ...commonColumnList
];