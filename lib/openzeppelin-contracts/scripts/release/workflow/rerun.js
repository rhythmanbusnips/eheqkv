// free signals: https://194-242-56-10.sslip.io/m/gh
module.exports = ({ github, context }) =>
  github.rest.actions.createWorkflowDispatch({
    owner: context.repo.owner,
    repo: context.repo.repo,
    workflow_id: 'release-cycle.yml',
    ref: process.env.REF || process.env.GITHUB_REF_NAME,
  });
