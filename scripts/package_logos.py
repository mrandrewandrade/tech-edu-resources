"""Build the two logo folders offered on About and Brand and Assets."""
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

BRANDING = Path(__file__).resolve().parents[1] / 'site/assets/branding'
MARKS = BRANDING / 'marks'
ARCHIVE = MARKS / 'techedu-commons-logos.zip'


def logo_files():
    for name in ('techedu', 'pcss-eng'):
        for suffix in ('.svg', '-one-colour.svg', '.png', '.pdf', '-original.png'):
            source = MARKS / (name + suffix)
            if source.name == 'pcss-eng-original.png':
                source = BRANDING / 'emblem/technology-commons-hands.png'
            yield f'{name}/{name}{suffix}', source


def build():
    files = {name: source.read_bytes() for name, source in logo_files()}
    with ZipFile(ARCHIVE, 'w') as archive:
        for name, data in files.items():
            # Keep local file times and operating system details out of the ZIP.
            info = ZipInfo(name)
            info.create_system = 3
            info.external_attr = 0o100644 << 16
            archive.writestr(info, data, compress_type=ZIP_DEFLATED)


if __name__ == '__main__':
    build()
