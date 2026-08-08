// Career start dates, used to compute "X years" copy so it never goes stale.
// Evaluated once at build time (this is a fully static export), the same way
// the footer's `© {new Date().getFullYear()}` already works — see
// app/_components/footer.tsx.
const IT_CAREER_START = new Date(2013, 6, 1); // Ormec Engenharia, Jul 2013
const FRONTEND_CAREER_START = new Date(2020, 5, 1); // Lead Up, Jun 2020 — first dev role

function yearsSince(start: Date, reference: Date = new Date()): number {
  let years = reference.getFullYear() - start.getFullYear();
  const hadAnniversaryThisYear =
    reference.getMonth() > start.getMonth() ||
    (reference.getMonth() === start.getMonth() && reference.getDate() >= start.getDate());
  if (!hadAnniversaryThisYear) years -= 1;
  return years;
}

/** Whole years since starting in IT (Ormec, Jul 2013). */
export const itYears = yearsSince(IT_CAREER_START);

/** Whole years since the first frontend-focused role (Lead Up, Jun 2020). */
export const frontendYears = yearsSince(FRONTEND_CAREER_START);
