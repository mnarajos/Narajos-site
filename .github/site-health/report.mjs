// Writes a run's findings to the run summary. Outside pull requests it also opens, or adds to, one issue.
import {appendFileSync} from 'node:fs';

export async function report(title, lines, failed) {
  const body = lines.join('\n');
  console.log(body);
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `## ${title}\n\n${body}\n`);
  const {GITHUB_TOKEN: token, GITHUB_REPOSITORY: repo, GITHUB_RUN_ID: run, GITHUB_REPOSITORY_OWNER: owner} = process.env;
  if (!failed || !token || !run) return;
  const api = async (path, options = {}) => {
    const response = await fetch(`https://api.github.com/repos/${repo}${path}`, {...options,
      headers: {authorization: `Bearer ${token}`, accept: 'application/vnd.github+json'}});
    if (!response.ok) throw new Error(`GitHub ${response.status} for ${path}`);
    return response.json();
  };
  const text = `@${owner}\n\n${body.slice(0, 60000)}\n\nRun: https://github.com/${repo}/actions/runs/${run}`;
  const open = (await api('/issues?state=open&per_page=100')).find(issue => !issue.pull_request && issue.title === title);
  await api(open ? `/issues/${open.number}/comments` : '/issues',
    {method: 'POST', body: JSON.stringify(open ? {body: text} : {title, body: text})});
}
