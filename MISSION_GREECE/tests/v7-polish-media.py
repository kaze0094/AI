"""Make matched stills and a real-time comparison from locally captured browser video."""
from pathlib import Path
from PIL import Image,ImageDraw,ImageFont
import argparse,json,subprocess,tempfile

parser=argparse.ArgumentParser()
for option in ('before-film','after-film','before-scenes','after-scenes','out'):
    parser.add_argument('--'+option,type=Path,required=True)
args=parser.parse_args()
out=args.out;out.mkdir(parents=True,exist_ok=True)
names=['opening','control','mission-A','mission-B','mission-C','mission-D','verdict']
captions=['The Press Scramble / Welcome / Uplink','Mission Control','Mission A','Mission B','Mission C','Mission D','Final Economic Verdict']
slides=json.loads((Path(__file__).resolve().parents[1]/'src/slides.json').read_text())
font=ImageFont.truetype('DejaVuSans.ttf',15)
def compare(names,captions,before,after,dest,width=500,cols=2):
    height=round(width*9/16);pair_width=2*(width+3)+18;pair_height=height+47
    board=Image.new('RGB',(cols*pair_width,((len(names)+cols-1)//cols)*pair_height),'#101921')
    draw=ImageDraw.Draw(board)
    for i,(file,label) in enumerate(zip(names,captions)):
        x=(i%cols)*pair_width;y=(i//cols)*pair_height
        draw.text((x+8,y+3),label,font=font,fill='#ecdbb3')
        for j,directory in enumerate([before,after]):
            image=Image.open(directory/file).convert('RGB');image.thumbnail((width,height),Image.Resampling.LANCZOS)
            board.paste(image,(x+8+j*(width+3),y+24))
            draw.text((x+8+j*(width+3),y+height+25),['Before','After'][j],fill='#dddcd7')
    board.save(out/dest,'JPEG',quality=90,optimize=True)
compare([x+'.jpg' for x in names],captions,args.before_film,args.after_film,'seven-moments.jpg',width=580,cols=1)
for n in range(4):
    subset=slides[n*7:n*7+7]
    compare(['desktop-'+str(s['number']).zfill(2)+'.png' for s in subset],[s['id']+'   '+s['title'] for s in subset],args.before_scenes,args.after_scenes,'scenes-%02d-%02d.jpg'%(n*7+1,n*7+7),width=480,cols=1)
def probe(file):
    return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','default=nw=1:nk=1',str(file)]))
def ff(*args):
    subprocess.run(['ffmpeg','-nostdin','-hide_banner','-loglevel','error','-y',*map(str,args)],check=True)
# Original-size reels preserve the native 1920x1080 capture beside the paired overview.
with tempfile.TemporaryDirectory() as td:
    for phase,folder in [('before',args.before_film),('after',args.after_film)]:
        playlist=Path(td)/(phase+'.txt')
        playlist.write_text(''.join(f"file '{(folder/(name+'.webm')).resolve()}'\n" for name in names))
        ff('-f','concat','-safe','0','-i',playlist,'-vf','fps=25,format=yuv420p','-an',
           '-c:v','libx264','-threads','2','-preset','veryfast','-crf','25','-movflags','+faststart',out/(phase+'-1080p.mp4'))
chapters=[];total=0
with tempfile.TemporaryDirectory() as td:
    temp=Path(td)
    for i,(name,label) in enumerate(zip(names,captions)):
        pair=[directory/(name+'.webm') for directory in (args.before_film,args.after_film)]
        duration=max(probe(p) for p in pair)
        vf=';'.join(f'[{j}:v]fps=25,scale=960:540,tpad=stop_mode=clone:stop_duration={duration:.2f},setsar=1[v{j}]' for j in range(2))
        vf+=";[v0][v1]hstack=inputs=2,pad=1920:592:0:52:color=0x101921,drawtext=font=Sans:text='BEFORE':x=16:y=16:fontsize=20:fontcolor=white,drawtext=font=Sans:text='AFTER':x=976:y=16:fontsize=20:fontcolor=white,drawtext=font=Sans:text='"+label+"':x=(w-tw)/2:y=16:fontsize=20:fontcolor=0xead8ac,format=yuv420p[out]"
        ff('-i',pair[0],'-i',pair[1],'-filter_complex_threads','2','-filter_complex',vf,'-map','[out]','-t',str(duration),'-an','-c:v','libx264','-threads','2','-preset','veryfast','-crf','23',temp/(str(i)+'.mp4'))
        actual=probe(temp/(str(i)+'.mp4'))
        chapters.append({'scene':name,'start_s':round(total,2),'duration_s':actual})
        total+=actual
    playlist=temp/'concat.txt'
    playlist.write_text(''.join(f"file '{i}.mp4'\n" for i in range(len(names))))
    ff('-f','concat','-safe','0','-i',playlist,'-c','copy','-movflags','+faststart',out/'before-after.mp4')
(out/'recording.json').write_text(json.dumps({'before':json.loads((args.before_film/'capture.json').read_text()),'after':json.loads((args.after_film/'capture.json').read_text()),'chapters':chapters,'note':'Each side is an independent real-time browser recording at 1920x1080, scaled to 960x540. A shorter take holds its last frame to the chapter boundary. Audio was not recorded.'},indent=2)+'\n')
