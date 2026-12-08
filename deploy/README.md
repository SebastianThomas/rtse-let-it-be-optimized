# Deploy on another host

The [Dockerfile](../Dockerfile) packages the public and presenter editions from one revision. The image contains speaker notes and any presenter-only slides. Use a private registry.

```sh
docker build -t rtse-slides:local .
docker run --rm -p 127.0.0.1:8080:8080 rtse-slides:local
```

For the presenter edition, publish port 8081 and mount a directory containing `htpasswd` at `/etc/nginx/presenter-auth` read-only. Use `htpasswd -nB presenter` to generate the file's single line. On a server, serve the two ports on separate HTTPS hosts. Use the presenter host for both `/1` and `/presenter/1` when syncing a projector and presenter window.

## Kubernetes and GitHub Actions

- Set the hostnames and Gateway references in the HTTPRoutes in this directory. Point DNS at the gateway, provide TLS certificates and update the URLs in [deploy-image.yml](../.github/workflows/deploy-image.yml) to match.
- Run `kubectl kustomize deploy` from the repo root to inspect the manifests. The release job supplies the image digest and creates the `rtse-ghcr-pull` and `rtse-presenter-auth` secrets.
- For the included homelab workflow, set `HEADSCALE_URL`, `TS_AUTHKEY`, `KUBE_API`, `KUBE_CA` (base64) and `KUBE_TOKEN` (decoded) in the GitHub `production` environment. Adapt the shared Headscale and K3s actions if the target cluster uses a different access path.
- Set `PRESENTER_HTPASSWD` to the complete `presenter:hash` line, `GHCR_PUSH_TOKEN` to the package owner's classic PAT with `write:packages`, and `GHCR_PULL_TOKEN` to a classic PAT with `read:packages`. Set `GHCR_PULL_USERNAME` as a secret or variable to the latter token's owner. Allow the default branch and `v*` tags in the environment.

### Private GHCR package

Create the package independently of the source repository. Replace the example owner and repository with their lowercase GitHub names and log in with the publish PAT.

```sh
owner=your-github-login
repository=your-repository
docker login ghcr.io -u "$owner"
docker buildx build --push --provenance=false \
  -t "ghcr.io/$owner/${repository}-presenter-private-v3:privacy-check" - <<'DOCKERFILE'
FROM scratch
LABEL org.opencontainers.image.description="Empty marker for verifying presenter package access"
DOCKERFILE
```

Confirm private visibility and leave permissions independent of the source repo. If the pull token has a different owner, grant that account read access. Keep the `privacy-check` tag. The workflow requires authenticated access and anonymous denial on the marker before pushing the deck. [GitHub package permissions](https://docs.github.com/en/packages/learn-github-packages/configuring-a-packages-access-control-and-visibility)

Run **Build and deploy** from the default branch, or push a `v*` tag from its history. Select `publish_only` for a registry check without a cluster rollout. Notes committed to a public source repo are readable there.

To roll out an already-published version, run **Deploy only** and enter its Git tag, such as `v0.1.9`. The workflow finds the image built from that commit, verifies private access and deploys the digest using the current Kubernetes manifests.
