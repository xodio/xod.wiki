## Prepare CHANGELOG

Complete `./CHANGELOG.md` with changes done since the last published release. Place the changes under the top section labeled `## Not yet released`. Create the section if necessary.

Use the [list of recent PRs](https://github.com/xodio/xod/pulls?q=is%3Apr+is%3Aclosed+sort%3Aupdated-desc) to craft the log. Use a natural language to describe the changes. It should be clear to xoders.

Make a PR with updated changelog to perform review.

## Bump version

### Prepare new version environment

- [ ] Set env var to be used later in the process (given the version to release is 0.42.0):

  ```bash
  export XOD_NEW_VERSION=0.42.0
  ```
- [ ] Create a release branch:

  ```bash
  git checkout -b release-${XOD_NEW_VERSION:?}
  ```

### Bump packages

- [ ] Update versions in various `package.json`s

  ```bash
  npm run lerna -- publish --skip-git --skip-npm --cd-version minor
  ```
  (use `--cd-version patch` if it is a hotfix release)

### Update changelog

- [ ] Replace `## Not yet released` title with new version number and today date.

### Update libraries

- [ ] Bump all library versions in `workspace/__lib__/xod/*/project.xod` to match `XOD_NEW_VERSION`.

  ```bash
  ./tools/bump-workspace-lib-versions.sh
  ```

### Commit and tag

- [ ] Complete the local part of the process

  ```bash
  git commit --all --message "chore(infra): release $XOD_NEW_VERSION"
  git tag v${XOD_NEW_VERSION}
  ```

## Publish

### Build and upload distros

- [ ] Push the release branch to the origin


  ```bash
  git push origin release-${XOD_NEW_VERSION}
  ```

- [ ] Open a PR of `release-0.42.0` to `master`
  ```
  Release 0.42.0
  ```
  ```
  A formal PR, part of the [release procedure](https://github.com/xodio/xod/wiki/Releasing-a-New-Version).
  ```

- [ ] Wait for review approvals and CI verification (make the PR green)

- [ ] Push the tag to the origin. This would start building new distros on CI servers.

  ```bash
  git push origin v${XOD_NEW_VERSION}
  ```
  
- [ ] Merge the PR. This would start building new docker images on CI servers.

### Publish packages to NPM

```bash
yarn build && ls -d ./packages/* | grep -v "client" | xargs -I {} npm publish {}
```

### Update XOD libraries

- [ ] For each library in `./workspace/__lib__/xod*` do a `xodc publish` on behalf of respective user:
  
  ```bash
  export XOD_USERNAME="your_xodio_username"
  export XOD_PASSWORD="your_xodio_password"
  ls -d ./workspace/__lib__/xod/* | xargs -I {} yarn xodc publish --on-behalf=xod {}
  ls -d ./workspace/__lib__/xod-cloud/* | xargs -I {} yarn xodc publish --on-behalf=xod-cloud {}
  ls -d ./workspace/__lib__/xod-dev/* | xargs -I {} yarn xodc publish --on-behalf=xod-dev {}
  # ...
  ```

  (Check that all `xod*` libraries on https://xod.io/libs/?q=owner%3Axod, https://xod.io/libs/?q=owner%3Axod-dev etc have the new version.)

### Update xod-docs

See private wiki.

### Update browser-based IDE

See private wiki.

### Create a new release on GitHub

- [ ] Use plain 0.42.0 as the release title (no leading v)
- [ ] Point the release to the tag `v0.42.0` @ `master`
- [ ] Copy the relevant section of changelog to the release description

### Upkeep GitHub repo

- [ ] Close the [milestone](https://github.com/xodio/xod/milestones)
- [ ] Archive all cards on the [project board](https://github.com/xodio/xod/projects/1)
- [ ] Create and protect a new maintenance branch `0.42.x`
- [ ] Remove old maintenance branches

## Announce

- [ ] Create new topic on the forum
- [ ] Mention the release in relevant open threads
- [ ] Announce on Twitter
- [ ] Announce on Facebook
- [ ] Announce via e-mail
- [ ] Announce on [arduino.cc forum](http://forum.arduino.cc/)
- [ ] Announce on [reddit](https://www.reddit.com/r/arduino/)