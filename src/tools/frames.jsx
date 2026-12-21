export function ExcelHelp() {
  return (
    <details>
      <summary>{"How to import and manage records"}</summary>
      <p>
        {
          "Download the blank .xlsx template or edit an export. Fill Inventory and Orders using plain values. Keep the headers. Use YYYY-MM-DD dates and unique IDs. Available units, alerts and daily reports are recalculated during import."
        }
      </p>
      <p>
        {
          "Order statuses are Pending, Packed, Shipped, Delivered, Cancelled and Returned. Enter the outcome date only for the last three. Use one row per product line and allocate charges once across lines."
        }
      </p>
      <p>
        {
          "Only import trusted files. Matching SKUs and order IDs update existing records. Removing a row from Excel leaves the stored record unchanged."
        }
      </p>
    </details>
  );
}
export function PlanFrame() {
  return (
    <>
      <div id="planning" hidden>
        <button>{"Single product"}</button>
        <button>{"Compare markets"}</button>
        <button>{"Returns & RTO"}</button>
        <button>{"Bulk SKU check"}</button>
      </div>
      <section id="planner" className="card" hidden />
    </>
  );
}
