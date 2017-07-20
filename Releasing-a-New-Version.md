## Prepare CHANGELOG

Complete `./CHANGELOG.md` with changes done since the last published release. Place the changes under the top section labeled `## Not yet released`. Create the section if necessary.

Use [commits log](https://github.com/xodio/xod/commits/master) and [PR log](https://github.com/xodio/xod/pulls?q=is%3Apr+is%3Aclosed+sort%3Aupdated-desc) to craft the log. Use a natural language to describe the changes. It should be clear to xoders.

Make a PR with updated changelog to perform review.

## Bump version

### Bump packages

```bash
$ lerna publish --skip-git --skip-npm --cd-version minor
```

Use `--cd-version patch` if it is a hotfix release.

### Update changelog

Replace `## Not yet released` title with new version number and today date.

### Update libraries

Change versions in `workspace/lib/xod/*/project.xod` if a library changed since the last release.

### Commit and tag

Given the version of upcoming release is `0.42.0
```
$ git co -b release-0.42.0
$ git tag v0.42.0  # note leading 'v'
$ git commit
```

## Publish

### Build and upload distros

```
$ git push origin release-0.42.0 --tags
```

This would start building new distros on CI servers.

### Update XOD libraries

For each updated library in `./workspace/lib/xod` do `xodc publish --orgname=xod`

### Point `kubectl` to production cluster

```
$ kubectl config current-context
gke_xodio-...

$ kubectl config use-context gke_xodio-...production
```

### Update browser-based IDE

- Merge the PR of `release-0.42.0` to `master`
- Wait for docker image build to complete (TODO: how to watch?)
- Update the production cluster image:

    ```
    $ kubectl set image deployment/ide -n=site ide=xodio/ide:0.42.0
    ```

### Update the docs

- Update the production cluster image:

    ```
    $ kubectl set image deployment/site -n=site site=xodio/site-production:0.42.0-<git_hash>
    ```

### Create a new release on GitHub

- Use plain 0.42.0 as the release title (no leading v)
- Point the release to the tag `v0.42.0` @ `master`
- Copy the relevant section of changelog to the release description

## Announce

- Create new topic on the forum
- Announce on Twitter
- Announce on Facebook
- Announce via e-mail