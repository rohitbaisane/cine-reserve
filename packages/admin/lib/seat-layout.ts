export const SEAT_COLUMNS = 17;
export const AISLE_COLUMN = 9;

export type SeatCategory = "Recliner" | "Prime" | "Classic";

export type LayoutSeat = {
  id: string;
  row: string;
  number: number;
  category: SeatCategory;
  columnStart: number;
  columnSpan: number;
};

export type LayoutRow = {
  label: string;
  category: SeatCategory;
  seats: LayoutSeat[];
};

type RowSpec = {
  label: string;
  category: SeatCategory;
  perSide: number;
  span: number;
};

const ROW_SPECS: RowSpec[] = [
  { label: "A", category: "Recliner", perSide: 4, span: 2 },
  { label: "B", category: "Recliner", perSide: 4, span: 2 },
  { label: "C", category: "Prime", perSide: 7, span: 1 },
  { label: "D", category: "Prime", perSide: 7, span: 1 },
  { label: "E", category: "Prime", perSide: 7, span: 1 },
  { label: "F", category: "Prime", perSide: 7, span: 1 },
  { label: "G", category: "Classic", perSide: 8, span: 1 },
  { label: "H", category: "Classic", perSide: 8, span: 1 },
  { label: "I", category: "Classic", perSide: 8, span: 1 },
  { label: "J", category: "Classic", perSide: 8, span: 1 },
  { label: "K", category: "Classic", perSide: 8, span: 1 },
  { label: "L", category: "Classic", perSide: 8, span: 1 },
];

function placeRow(spec: RowSpec): LayoutRow {
  const seats: LayoutSeat[] = [];
  const leftStart = AISLE_COLUMN - spec.perSide * spec.span;

  for (let index = 0; index < spec.perSide; index += 1) {
    const number = index + 1;
    seats.push({
      id: `${spec.label}-${number}`,
      row: spec.label,
      number,
      category: spec.category,
      columnStart: leftStart + index * spec.span,
      columnSpan: spec.span,
    });
  }

  for (let index = 0; index < spec.perSide; index += 1) {
    const number = spec.perSide + index + 1;
    seats.push({
      id: `${spec.label}-${number}`,
      row: spec.label,
      number,
      category: spec.category,
      columnStart: AISLE_COLUMN + 1 + index * spec.span,
      columnSpan: spec.span,
    });
  }

  return { label: spec.label, category: spec.category, seats };
}

export const seatRows: LayoutRow[] = ROW_SPECS.map(placeRow);

export const SCREEN_CAPACITY = seatRows.reduce((sum, row) => sum + row.seats.length, 0);
