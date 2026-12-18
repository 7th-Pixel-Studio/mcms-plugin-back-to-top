# mcms-plugin-back-to-top

An MCMS plugin: a floating "back to top" button, styled with the site's theme.

The plugin itself is the [`plugin/`](plugin/) folder; this repository's other
files (this README, `.gitignore`, workflows…) are not part of it. In the store's
`index.json`, a release of this plugin therefore uses `"path": "plugin"`.

## Releasing a version

1. Change the files in `plugin/` and the `version` in `plugin/plugin.json`.
2. Check it and get its digest (in an MCMS project):

   ```bash
   python manage.py mcms_plugins check path/to/mcms-plugin-back-to-top --path plugin
   ```

3. Commit and push. Note the full commit SHA (`git rev-parse HEAD`).
4. Open a pull request in `7th-Pixel-Studio/mcms-plugin-store` adding the
   release (version, repository, commit, path, sha256) to `index.json`.
