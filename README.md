# Peptidepidia

Auto-deploys to [test.avidpeptides.com](https://test.avidpeptides.com) via GitHub Actions on every push to `main`.

## Setup — GitHub Secrets

Add these secrets in your repo settings at **Settings → Secrets and variables → Actions → New repository secret**:

| Secret             | Value                                                                 |
|--------------------|-----------------------------------------------------------------------|
| `SFTP_HOST`        | Your SiteGround SFTP hostname (find in Site Tools → FTP Accounts)     |
| `SFTP_USER`        | Your SiteGround FTP/SFTP username                                     |
| `SFTP_PASSWORD`    | Your SiteGround FTP/SFTP password                                     |
| `SFTP_PORT`        | `21` for FTP (or `18765` for SFTP — see note below)                   |
| `SFTP_REMOTE_PATH` | Server path, e.g. `/test.avidpeptides.com/public_html/`               |

### Finding your SiteGround credentials

1. Log in to [SiteGround](https://my.siteground.com)
2. Go to **Site Tools** for the site hosting avidpeptides.com
3. Navigate to **Site → FTP Accounts**
4. Create or use an existing FTP account — note the hostname, username, and password
5. The remote path is usually `/test.avidpeptides.com/public_html/` for subdomains

### Using SFTP instead of FTP

If you prefer SFTP (port 18765 on SiteGround), change `protocol: ftp` to `protocol: ftps` in `.github/workflows/deploy.yml` and set `SFTP_PORT` to `18765`.

## Project Structure

```
public/          ← Everything in here gets deployed to the server
  index.html     ← Your site's entry point
```

Place all files you want on the live site inside the `public/` folder.
