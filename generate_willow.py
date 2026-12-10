"""Generate reusable narration files without exposing credentials to the website."""
import argparse, hashlib, json, os, pathlib, time, urllib.request
ROOT=pathlib.Path(__file__).resolve().parent
VOICE='KawCxeVfqUJwiBiqmHEh'
MODEL='eleven_multilingual_v2'
parser=argparse.ArgumentParser();parser.add_argument('--limit',type=int,default=20);parser.add_argument('--dry-run',action='store_true');args=parser.parse_args()
if args.limit<0:parser.error('limit must be zero (all) or positive')
texts=list(dict.fromkeys(json.loads((ROOT/'willow-prompts.json').read_text())))
manifest=ROOT/'willow-manifest.json'
def name(t):return 'willow-'+hashlib.sha256((VOICE+'\0'+MODEL+'\0'+t).encode()).hexdigest()[:24]+'.mp3'
ready={t:name(t) for t in texts if (ROOT/name(t)).is_file() and (ROOT/name(t)).stat().st_size>512}
missing=[t for t in texts if t not in ready]; batch=missing[:args.limit] if args.limit else missing
print(f'{len(ready)} cached; {len(missing)} missing; batch: {len(batch)} clips / {sum(map(len,batch))} input characters')
if args.dry_run:raise SystemExit(0)
key=os.environ.get('ELEVENLABS_API_KEY');
if not key:raise SystemExit('Missing repository secret ELEVENLABS_API_KEY')
for i,t in enumerate(batch):
    req=urllib.request.Request(f'https://api.elevenlabs.io/v1/text-to-speech/{VOICE}?output_format=mp3_44100_128',data=json.dumps({'text':t,'model_id':MODEL}).encode(),headers={'xi-api-key':key,'Content-Type':'application/json','Accept':'audio/mpeg'},method='POST')
    with urllib.request.urlopen(req,timeout=90) as r:
        data=r.read()
        if not r.headers.get('Content-Type','').startswith('audio/') or len(data)<=512:raise RuntimeError('Unexpected audio response')
    path=ROOT/name(t);tmp=path.with_suffix('.tmp');tmp.write_bytes(data);tmp.replace(path);ready[t]=path.name
    manifest.write_text(json.dumps(ready,ensure_ascii=False,indent=2)+'\n')
    print(f'Created {i+1}/{len(batch)}: {path.name}',flush=True);time.sleep(.25)
manifest.write_text(json.dumps(ready,ensure_ascii=False,indent=2)+'\n')
print(f'Available: {len(ready)}/{len(texts)}')
