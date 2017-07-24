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

Given the version of upcoming release is `0.42.0`
```
$ git checkout -b release-0.42.0
$ git commit
$ git tag v0.42.0  # note leading 'v'
```

## Publish

### Build and upload distros

- Push the release branch and the tag to the origin. This would start building new distros on CI servers.
  ```
  $ git push origin release-0.42.0 v0.42.0
  ```
  
- Open a PR of `release-0.42.0` to `master`
- Merge the PR. This would start building new docker images on CI servers.


### Update XOD libraries

For each updated library in `./workspace/lib/xod` do `xodc publish --orgname=xod`:

```bash
$ xodc publish --orgname=xod ./workspace/lib/xod/core
$ xodc publish --orgname=xod ./workspace/lib/xod/common-hardware
# ...
```

### Update browser-based IDE

- Wait for docker image build to complete. Watch for docker tags on the [web page](https://hub.docker.com/r/xodio/ide/tags/) or on command line:

  ```bash
  $ curl -s 'https://registry.hub.docker.com/v2/repositories/xodio/ide/tags/'  | jq '."results"[]["name"]' | tr -d '"'
  ```  

- Update the production cluster image (`XOD_PRODUCTION_CONTEXT` is configured when devops permissions are granted):

    ```bash
    $ kubectl --context ${XOD_PRODUCTION_CONTEXT:?} set image deployment/ide -n=site ide=xodio/ide:0.42.0
    ```

### Update the docs

- Wait for docker image build to complete. Watch for docker tags on the [web page](https://hub.docker.com/r/xodio/site-production/tags/) or on command line:

    ```bash
    $ curl -s 'https://registry.hub.docker.com/v2/repositories/xodio/site-production/tags/'  | jq '."results"[]["name"]' | tr -d '"'
    ```  

- Update the production cluster image (note versioning differs):

    ```bash
    $ kubectl --context ${XOD_PRODUCTION_CONTEXT:?} set image deployment/site -n=site site=xodio/site-production:1.2.3-abcdef0
    ```

### Create a new release on GitHub

- Use plain 0.42.0 as the release title (no leading v)
- Point the release to the tag `v0.42.0` @ `master`
- Copy the relevant section of changelog to the release description

## Announce

- Create new topic on the forum
- Mention the release in relevant open threads
- Announce on Twitter
- Announce on Facebook
- Announce via e-mail