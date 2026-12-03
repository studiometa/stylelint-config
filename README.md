# StyleLint Configuration

[![NPM Version](https://img.shields.io/npm/v/@studiometa/stylelint-config.svg?style=flat-square)](https://www.npmjs.com/package/@studiometa/stylelint-config)
[![Dependency Status](https://img.shields.io/david/studiometa/stylelint-config.svg?label=deps&style=flat-square)](https://david-dm.org/studiometa/stylelint-config)
[![devDependency Status](https://img.shields.io/david/dev/studiometa/stylelint-config.svg?label=devDeps&style=flat-square)](https://david-dm.org/studiometa/stylelint-config?type=dev)

> Studio Meta's one and only Stylelint configuration to be used across projects.

## Usage

Install the package with your favorite package manager:

```bash
yarn add --dev @studiometa/stylelint-config
# or
npm install --save-dev @studiometa/stylelint-config
```

Create a `.stylelintrc.js` in your project's root folder with the following:

```js
module.exports = {
  extends: '@studiometa/stylelint-config',
};
```

It is recommended to use [Prettier](https://prettier.io/) in your project for a more opinionated linting and formatting of your files. To do so, you can use the `prettier` configuration sent in this package. Add a `.prettierrc` file at the root of your project and set the StyleLint configuration as follow:

```js
module.exports = {
  extends: '@studiometa/stylelint-config/prettier',
};
```

## Contributing

Do not edit `CHANGELOG.md`. Each pull request adds a fragment in `.changelog/<slug>.md`, where the slug is the branch name without its prefix (`feature/foo` → `foo.md`). A fragment only contains `### Added|Changed|Deprecated|Removed|Fixed|Security|Dependencies` headings, each followed by its entries:

```markdown
### Fixed

- Fix the order of the `inset` properties
```

Do not write the pull request number: the release adds it. A pull request that changes `src/` or `package.json` needs a fragment, unless it has the `no-changelog` label (tests, tooling). Pull requests from Renovate and Dependabot need no fragment. See [`weareikko/changelog`](https://github.com/weareikko/changelog) for the format.

Each merge into `main` releases what its fragments describe. The `publish-and-release` workflow runs the checks, gets the next version from the fragments (an `Added` entry gives a minor version, other entries a patch version, a `Breaking:` entry a major version), folds the fragments into `CHANGELOG.md`, bumps `package.json`, commits `Release <version>`, tags, creates the GitHub release and publishes to npm. A merge without fragments releases nothing. A manual run forces a bump:

```bash
gh workflow run publish-and-release.yml -f version=major # or minor / patch
```

To release prereleases, add a `.changelog/prerelease` file with one identifier (`alpha`, `beta` or `rc`): each merge with fragments then releases the next prerelease (`5.0.0-rc.0`, `5.0.0-rc.1`), on the `next` dist-tag on npm and as a prerelease on GitHub. The pull request that deletes the file releases the stable version. See [Prereleases](https://github.com/weareikko/changelog#prereleases).

The workflow publishes with npm trusted publishing: it needs no npm token. If the publish job fails, use "Re-run failed jobs": npm skips a version that it already has.

## TODO

- Add tests (cf. [tests](https://github.com/stylelint/stylelint-config-recommended/blob/master/__tests__/index.test.js) from recommended configuration)
