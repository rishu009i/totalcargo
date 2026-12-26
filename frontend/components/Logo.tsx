import { company, wordmark } from "../content/site";
export function Logo() {
  return (
    <span className="brand">
      <svg viewBox="0 0 42 36" aria-hidden="true" fill="currentColor">
        <path d="M13 1h28l-4.1 9H9zM9 13h28l-4.1 9H5zM5 25h28l-4.1 9H1z" />
      </svg>
      <span>
        <span className="brand-word">
          {wordmark.primary}
          <b>{wordmark.accent}</b>
        </span>
        <span className="byline">by {company}</span>
      </span>
    </span>
  );
}
