"""Generate local QR assets for confirmed, live app listings."""

import json

from generate_seo_files import ROOT, live_store_url, load_site

OUT = ROOT / 'src' / 'assets' / 'qr'
MANIFEST = ROOT / 'src' / 'content' / 'store-qr.json'


def main() -> None:
    site = load_site()
    stores = {'googlePlay': 'play.google.com', 'appStore': 'apps.apple.com'}
    listings = {
        store: url for store, host in stores.items()
        if (url := live_store_url(site, store, host))
    }

    if listings:
        import qrcode

        OUT.mkdir(parents=True, exist_ok=True)
        for store, url in listings.items():
            qrcode.make(url).save(OUT / f'{store}.png')

    for store in stores.keys() - listings.keys():
        (OUT / f'{store}.png').unlink(missing_ok=True)
    MANIFEST.write_text(json.dumps(listings, indent=2) + '\n', encoding='utf-8')


if __name__ == '__main__':
    main()
