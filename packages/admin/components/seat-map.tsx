"use client";

import { useState } from "react";
import { SCREEN_CAPACITY, SEAT_COLUMNS, seatRows } from "@/lib/seat-layout";

export function SeatMap() {
  const [selected, setSelected] = useState<string[]>([]);

  function toggle(id: string) {
    setSelected((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  return (
    <div className="seat-map">
      <p className="screen-label">Screen</p>
      <div className="screen-bar" />
      <div className="seat-map-scroll">
        {seatRows.map((row, index) => {
          const previous = seatRows[index - 1];
          const showCategory = !previous || previous.category !== row.category;
          return (
            <div key={row.label}>
              {showCategory ? <p className="seat-category">{row.category}</p> : null}
              <div
                className="seat-row"
                style={{
                  gridTemplateColumns: `1.25rem repeat(${SEAT_COLUMNS}, minmax(1.35rem, 1fr))`,
                }}
              >
                <span className="seat-row-label">{row.label}</span>
                {row.seats.map((seat) => {
                  const isSelected = selected.includes(seat.id);
                  return (
                    <button
                      key={seat.id}
                      type="button"
                      className={`seat seat-${seat.category.toLowerCase()}${isSelected ? " is-selected" : ""}`}
                      style={{ gridColumn: `${seat.columnStart + 1} / span ${seat.columnSpan}` }}
                      aria-pressed={isSelected}
                      aria-label={`${seat.row}${seat.number}, ${seat.category}`}
                      onClick={() => toggle(seat.id)}
                    >
                      {seat.number}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
      <ul className="seat-legend">
        <li>
          <span className="seat seat-recliner" /> Recliner
        </li>
        <li>
          <span className="seat seat-prime" /> Prime
        </li>
        <li>
          <span className="seat seat-classic" /> Classic
        </li>
        <li>
          <span className="seat is-selected" /> Selected
        </li>
      </ul>
      <p className="lede">
        {selected.length} of {SCREEN_CAPACITY} selected
      </p>
    </div>
  );
}
