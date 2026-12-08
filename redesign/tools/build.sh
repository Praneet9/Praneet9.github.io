#!/bin/sh
# inline data.js into concept sources -> ../concept-*.html
cd "$(dirname "$0")"
for c in a b c d; do
  [ -f src-$c.html ] && python3 -c "import sys;s=open('src-$c.html').read();open('../concept-$c.html','w').write(s.replace('/*@DATA*/',open('data.js').read()))"
done
true
