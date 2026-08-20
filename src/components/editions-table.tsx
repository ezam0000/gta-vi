import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faXmark } from "@fortawesome/free-solid-svg-icons";
import {
  EDITIONS,
  PRICE_NOTE,
  ROWS,
  STORES,
  amazonSearchHref,
} from "@/lib/editions";

function Cell({ value }: { value: string }) {
  if (value === "Yes") {
    return (
      <span className="editions-cell">
        <FontAwesomeIcon icon={faCheck} />
        <span className="sr-only">Yes</span>
      </span>
    );
  }
  if (value === "No") {
    return (
      <span className="editions-cell editions-cell--no">
        <FontAwesomeIcon icon={faXmark} />
        <span className="sr-only">No</span>
      </span>
    );
  }
  return <span className="editions-cell">{value}</span>;
}

export function EditionsTable() {
  const amazon = amazonSearchHref();
  const affiliate = Boolean(process.env.NEXT_PUBLIC_AMAZON_ASSOCIATES_TAG);

  return (
    <div className="editions">
      <div className="editions-grid" role="table">
        <div role="row" className="editions-row editions-row--head">
          <div role="columnheader" className="editions-label" />
          <div role="columnheader">
            <p className="editions-name">{EDITIONS.standard.name}</p>
            <p className="editions-price">{EDITIONS.standard.price}</p>
          </div>
          <div role="columnheader">
            <p className="editions-name">{EDITIONS.ultimate.name}</p>
            <p className="editions-price">{EDITIONS.ultimate.price}</p>
          </div>
        </div>
        {ROWS.map((row) => (
          <div role="row" className="editions-row" key={row.label}>
            <div role="rowheader" className="editions-label">
              {row.label}
            </div>
            <div role="cell">
              <Cell value={row.standard} />
            </div>
            <div role="cell">
              <Cell value={row.ultimate} />
            </div>
          </div>
        ))}
      </div>
      <p className="editions-note">{PRICE_NOTE}</p>
      <p className="editions-note">
        Xbox Store lists the Ultimate Edition Upgrade on its own at $20.00 US.
        Standard owners can buy that later.{" "}
        <a href={STORES.xboxUpgrade} rel="noopener noreferrer">
          Xbox upgrade
        </a>
        .
      </p>
      <div className="editions-stores">
        <a href={STORES.psStandard} rel="noopener noreferrer">
          PlayStation Standard
        </a>
        <a href={STORES.psUltimate} rel="noopener noreferrer">
          PlayStation Ultimate
        </a>
        <a href={STORES.xboxStandard} rel="noopener noreferrer">
          Xbox Standard
        </a>
        <a href={STORES.xboxUltimate} rel="noopener noreferrer">
          Xbox Ultimate
        </a>
        <a href={amazon} rel="noopener noreferrer">
          Amazon
        </a>
      </div>
      {affiliate ? (
        <p className="editions-note">
          As an Amazon Associate this site earns from qualifying purchases.
        </p>
      ) : null}
    </div>
  );
}
