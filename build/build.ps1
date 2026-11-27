Set-Location E:\makefun\work\news-image-1127-gb
node E:/makefun/bin/gshot.mjs E:/makefun/work/news-image-1127-gb/build x E:/makefun/work/news-image-1127-gb/build/raw.png 1024 1024 90 2500
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
python build/pack.py
exit $LASTEXITCODE
