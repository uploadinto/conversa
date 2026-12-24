set -eu
npm pack converse.js@14.0.1 --silent --ignore-scripts
echo "8b937f05ca8a54879e028842936a6602c30fb07641af37046968805568547c69  converse.js-14.0.1.tgz" | sha256sum -c -
mkdir -p public
tar -xzf converse.js-14.0.1.tgz -C public --strip-components=2 package/dist
cp *.html mobile.css mobile.js public/
