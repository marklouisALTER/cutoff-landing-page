import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import { DEMO, type FeatureVisual } from "@/content/site";
import styles from "./Features.module.css";

/** November 2026 starts on a Sunday; the 15th is a Sunday, so payday moves to Fri the 13th. */
const NOV_2026_FIRST_WEEKDAY = 0;
const DAYS = 30;
const WEEK = ["S", "M", "T", "W", "T", "F", "S"] as const;

function ScheduleVisual() {
  const cells = [...Array<null>(NOV_2026_FIRST_WEEKDAY).fill(null), ...Array.from({ length: DAYS }, (_, i) => i + 1)];
  return (
    <div className={styles.cal} role="img" aria-label="November 2026: the 15th falls on a Sunday, so payday moves to Friday the 13th. The 30th is a payday.">
      <div className={styles.calHead}>
        <span>November 2026</span>
        <span className={styles.calTag}>Day before</span>
      </div>
      <div className={styles.calGrid} aria-hidden="true">
        {WEEK.map((d, i) => (
          <span key={`w${i}`} className={styles.calWeek}>
            {d}
          </span>
        ))}
        {cells.map((day, i) => (
          <span
            key={i}
            className={cn(
              styles.calDay,
              day === 13 && styles.calPay,
              day === 30 && styles.calPay,
              day === 15 && styles.calMoved,
              day === 10 && styles.calToday,
            )}
          >
            {day ?? ""}
          </span>
        ))}
      </div>
    </div>
  );
}

function AccountsVisual() {
  return (
    <ul className={styles.accounts} aria-label="Accounts">
      {DEMO.accounts.map((a) => (
        <li key={a.name} className={cn(styles.acct, styles[`acct_${a.tone}`])}>
          <span className={styles.acctName}>{a.name}</span>
          <span className={styles.acctKind}>{a.kind}</span>
          <span className={styles.acctAmt}>{a.amount}</span>
        </li>
      ))}
    </ul>
  );
}

function OwedVisual() {
  return (
    <ul className={styles.rows} aria-label="Owed to you">
      {DEMO.owed.map((p) => (
        <li key={p.name} className={styles.row}>
          <span className={styles.avatar} aria-hidden="true">
            {p.name[0]}
          </span>
          <span className={styles.rowText}>
            <span className={styles.rowName}>{p.name}</span>
            <span className={cn(styles.rowNote, p.late && styles.late)}>{p.note}</span>
          </span>
          <span className={styles.rowAmt}>{p.amount}</span>
        </li>
      ))}
    </ul>
  );
}

function BillsVisual() {
  return (
    <ul className={styles.rows} aria-label="Bills this cutoff">
      {DEMO.bills.map((b) => (
        <li key={b.name} className={styles.row}>
          <span className={cn(styles.billIcon, b.paid && styles.billPaid)} aria-hidden="true">
            <Icon name={b.paid ? "check" : "calendar"} size={16} strokeWidth={2.2} />
          </span>
          <span className={styles.rowText}>
            <span className={styles.rowName}>{b.name}</span>
            <span className={cn(styles.rowNote, !b.paid && styles.due)}>{b.note}</span>
          </span>
          <span className={cn(styles.rowAmt, b.paid && styles.rowDone)}>{b.amount}</span>
        </li>
      ))}
    </ul>
  );
}

function HiddenVisual() {
  return (
    <div className={styles.hide} role="img" aria-label="Left to spend switching between ₱5,451.00 and hidden dots">
      <span className={styles.hideLabel} aria-hidden="true">
        Left to spend
        <Icon name="eyeOff" size={16} />
      </span>
      <span className={styles.hideSwap} aria-hidden="true">
        <span className={styles.hideShown}>
          ₱5,451<small>.00</small>
        </span>
        <span className={styles.hideDots}>₱ ••••••</span>
      </span>
    </div>
  );
}

export const VISUALS: Record<FeatureVisual, () => React.JSX.Element> = {
  schedule: ScheduleVisual,
  accounts: AccountsVisual,
  owed: OwedVisual,
  bills: BillsVisual,
  hidden: HiddenVisual,
};
