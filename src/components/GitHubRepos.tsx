import { useCallback, useEffect, useState } from 'react';
import {
  fetchGitHubRepos,
  formatRepoUpdatedDate,
  GITHUB_PROFILE_URL,
  GITHUB_USERNAME,
  type GitHubRepoItem,
} from '../lib/github';
import { safeWebUrl } from '../lib/links';
import { Icon } from './Icon';
import { ScrollReveal } from './Reveal';

type FeedState =
  | { status: 'loading' }
  | { status: 'ready'; repos: GitHubRepoItem[] }
  | { status: 'fallback'; message: string };

const SKELETON_SLOTS = [0, 1, 2, 3, 4, 5];

export function GitHubRepos() {
  const [state, setState] = useState<FeedState>({ status: 'loading' });
  const profileHref = safeWebUrl(GITHUB_PROFILE_URL);

  const loadRepos = useCallback(async (bypassCache = false, signal?: AbortSignal) => {
    setState({ status: 'loading' });
    const result = await fetchGitHubRepos({ bypassCache, signal });
    if (signal?.aborted) return;

    if (result.ok && result.repos.length > 0) {
      setState({ status: 'ready', repos: result.repos });
    } else if (result.ok) {
      setState({
        status: 'fallback',
        message: 'No public repositories were returned right now. View full activity on GitHub.',
      });
    } else {
      setState({
        status: 'fallback',
        message: result.message,
      });
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    void loadRepos(false, controller.signal);
    return () => controller.abort();
  }, [loadRepos]);

  return (
    <div className="github-repos-subsection" aria-labelledby="github-repos-heading">
      <div className="github-repos-header">
        <div>
          <p className="eyebrow">
            <span className="section-number">01.1</span> / LIVE GITHUB REST API
          </p>
          <h2 id="github-repos-heading" className="github-repos-title">
            Live GitHub Activity &amp; Repositories
          </h2>
          <p className="github-repos-subtitle">
            Real-time public repository metadata fetched directly from{' '}
            <code>@{GITHUB_USERNAME}</code> via the GitHub REST API.
          </p>
        </div>

        {profileHref && (
          <a
            className="button button-secondary github-profile-btn"
            href={profileHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="github" size={15} />
            <span>View @{GITHUB_USERNAME}</span>
            <Icon name="arrow-up-right" size={14} />
          </a>
        )}
      </div>

      {state.status === 'loading' && (
        <div
          className="github-repos-grid"
          role="status"
          aria-live="polite"
          aria-busy="true"
          aria-label="Loading public GitHub repositories"
        >
          {SKELETON_SLOTS.map((slot) => (
            <div className="github-repo-card is-skeleton" key={slot} aria-hidden="true">
              <div className="skeleton-line skeleton-title" />
              <div className="skeleton-line skeleton-body" />
              <div className="skeleton-line skeleton-body-short" />
              <div className="skeleton-line skeleton-meta" />
            </div>
          ))}
        </div>
      )}

      {state.status === 'ready' && (
        <ul className="github-repos-grid" aria-label="Recently updated public GitHub repositories">
          {state.repos.map((repo, index) => {
            const safeUrl = safeWebUrl(repo.url);
            return (
              <li key={repo.id} className="github-repo-item">
                <ScrollReveal delay={Math.min(index * 0.04, 0.16)} className="github-repo-reveal">
                  <div className="github-repo-card">
                    <div className="github-repo-top">
                      <span className="github-repo-icon" aria-hidden="true">
                        <Icon name="git" size={15} />
                      </span>
                      <h3 className="github-repo-name">
                        {safeUrl ? (
                          <a href={safeUrl} target="_blank" rel="noopener noreferrer">
                            <span>{repo.name}</span>
                            <Icon name="arrow-up-right" size={14} className="github-repo-arrow" />
                          </a>
                        ) : (
                          <span>{repo.name}</span>
                        )}
                      </h3>
                    </div>

                    <p className="github-repo-desc">{repo.description}</p>

                    <div className="github-repo-meta">
                      <span className="github-lang-badge">
                        <span className="github-lang-dot" aria-hidden="true" />
                        <span>{repo.language ?? 'Software'}</span>
                      </span>

                      <span className="github-meta-stat" title={`${repo.stars} GitHub stars`}>
                        <Icon name="star" size={12} />
                        <span>{repo.stars}</span>
                      </span>

                      <span className="github-meta-updated">
                        Updated {formatRepoUpdatedDate(repo.updatedAt)}
                      </span>
                    </div>
                  </div>
                </ScrollReveal>
              </li>
            );
          })}
        </ul>
      )}

      {state.status === 'fallback' && (
        <div className="github-fallback-card" role="status" aria-live="polite">
          <div className="github-fallback-info">
            <Icon name="github" size={18} />
            <div>
              <p className="github-fallback-title">Live GitHub feed temporarily unavailable</p>
              <p className="github-fallback-text">{state.message}</p>
            </div>
          </div>

          <div className="github-fallback-actions">
            <button
              type="button"
              className="button button-secondary"
              onClick={() => void loadRepos(true)}
            >
              <Icon name="refresh" size={14} />
              <span>Retry</span>
            </button>

            {profileHref && (
              <a
                className="button button-primary"
                href={profileHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="github" size={15} />
                <span>Open GitHub Profile</span>
                <Icon name="arrow-up-right" size={14} />
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
