// Every newsletter issue in the order the newsletter pages list them: the current issue (Library settings › Current
// newsletter) first, then the rest in the order Sanity returns them. Word versions are checked once per build.
import { checkWordVersions } from './accessible-word';
import { contentRepository } from './repository';
import type { LibraryNewsletter } from './types';

let ordered: Promise<{ newsletter?: LibraryNewsletter; issues: LibraryNewsletter[] }> | undefined;

export function orderedIssues() {
  ordered ??= (async () => {
    const { newsletter } = await contentRepository.getHome();
    const issues = await contentRepository.getNewsletters();
    await checkWordVersions(issues);
    return { newsletter: newsletter ?? undefined, issues: newsletter ? [newsletter, ...issues.filter(issue => issue.id !== newsletter.id)] : issues };
  })();
  return ordered;
}
