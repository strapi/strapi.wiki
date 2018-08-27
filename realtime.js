const http = require('http');

const GitHubAPI = require('@octokit/rest');
const ngrok = require('ngrok');

const {connect: githubConnect, repo: getLocalRepo} = require('../utils/github');
const say = require('../utils/say');
const {create: createSpinner, succeed: stopSpinner} = require('../utils/spinner');

const pkg = require('../../package');

const githubClient = new GitHubAPI({
  headers: {
    'user-agent': `${pkg.name} v${pkg.version}`
  }
});

module.exports = async () => {
  await githubConnect(githubClient);

  const {owner, repo} = await getLocalRepo();

  const port = 6993;

  createSpinner('Start ngrock server');
  const url = await ngrok.connect({
    proto: 'http',
    addr: port
  });

  createSpinner('Create hook');
  const {data: hook} = await githubClient.repos.createHook({owner, repo,
    name: 'web',
    events: ['*'],
    config: {
      content_type: 'json',
      secret: `${pkg.name}_${pkg.version}`,
      url
    }
  });

  stopSpinner();

  const stop = async () => {
    createSpinner('Remove hook');

    await githubClient.repos.deleteHook({owner, repo, hook_id: hook.id});

    stopSpinner();

    process.exit(1);
  };

  await say('Yo! Ready for waiting events', {
    notification: false
  });

  await new Promise(() => {
    http.createServer((req, res) => {
      let body = [];
      req.on('data', (chunk) => {
        body.push(chunk);
      }).on('end', async () => {
        body = JSON.parse(Buffer.concat(body).toString());

        const evt = req.headers['x-github-event'];
        let message;

        if (evt === 'issue_comment') {
          const source = body.issue.pull_request ? 'pull request' : 'issue';
          message = `${body.sender.login} ${body.action} comment in ${source} ${body.issue.title} - #${body.issue.number}`;
        }

        if (evt === 'push') {
          message = `${body.pusher.name} push in Strapi repository`;
        }

        if (evt === 'issues') {
          message = `${body.sender.login} ${body.action} issue named ${body.issue.title} - #${body.issue.number}`;
        }

        if (evt === 'watch') {
          message = `${body.sender.login} stars the Strapi repository`;
        }

        if (evt === 'pull_request') {
          message = `${body.sender.login} ${body.action} a pull request named ${body.pull_request.title} - #${body.pull_request.number}`;
        }

        if (message) {
          await say(message);
        }

        res.end();
      });
    }).listen(port);

    process.on('SIGINT', async () => {
      await say('Bye bye', {
        notification: false
      });

      stop();
    });
  });
};
