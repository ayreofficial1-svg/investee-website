"""STUB (completed in Phase 6): pre-deploy content guard.

Will fail (non-zero exit) on: unresolved [[NEEDS: …]] in content or config, null store URLs when
launchStatus is "live", forbidden terms in src/content/**, missing image alt text, legal pages with
placeholders lacking noindex, placeholder siteUrl, and file count/size beyond Cloudflare Pages limits.
Standard library only.
"""
import sys

if __name__ == "__main__":
    print("check_release.py is a stub until Phase 6.")
    sys.exit(0)
