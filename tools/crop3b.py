"""從三下課本 PDF 裁圖。座標單位是 PDF 點 (pt)，和 data/3b1、3b2.js 裡 figs 的 crop / 熱區同一套；合成圖用自己的座標。
用法：python3 crop3b.py <課本資料夾> <輸出 img 資料夾>
課本資料夾內要有：1(L01) 2(L02) ap(附錄) 的 .pdf"""
import sys, pymupdf
from concurrent.futures import ProcessPoolExecutor
from PIL import Image, ImageDraw, ImageFont
SRC,OUT=sys.argv[1:3]
FONT='/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc'
def cut(k,pg,box,z):
    p=pymupdf.open(f'{SRC}/{k}.pdf')[pg-1].get_pixmap(matrix=pymupdf.Matrix(z,z),clip=pymupdf.Rect(*box)); return Image.frombytes('RGB',(p.width,p.height),p.samples)
def one(n,k,pg,box,w,wipe=()):
    """wipe=((框,底色),…)：蓋掉被切到一半的內文，框用課本座標"""
    z=w/(box[2]-box[0]); im=cut(k,pg,box,z); d=ImageDraw.Draw(im)
    for b,c in wipe: d.rectangle([(b[0]-box[0])*z,(b[1]-box[1])*z,(b[2]-box[0])*z,(b[3]-box[1])*z],fill=c)
    im.save(f'{OUT}/{n}.jpg',quality=80)
def comp(n,W,H,z,parts,wipe=(),tags=(),circ=()):
    """parts=(冊,頁,框,x,y)；wipe=(框,底色) 蓋掉會洩題的字；tags=(字,x,y) 貼上甲乙丙標籤"""
    im=Image.new('RGB',(int(W*z),int(H*z)),'white')
    for k,pg,b,x,y in parts: im.paste(cut(k,pg,b,z),(int(x*z),int(y*z)))
    for b,(cx,cy,q) in circ:
        # 圓形照片：框內、圓外塗白，去掉旁邊的殘影
        m=Image.new('L',im.size,0); g=ImageDraw.Draw(m); g.rectangle([v*z for v in b],fill=255); g.ellipse([(cx-q)*z,(cy-q)*z,(cx+q)*z,(cy+q)*z],fill=0); im.paste('white',mask=m)
    d=ImageDraw.Draw(im)
    for b,c in wipe: d.rectangle([v*z for v in b],fill=c)
    f=ImageFont.truetype(FONT,int(15*z))
    for t,x,y in tags:
        d.rounded_rectangle([x*z,y*z,(x+22)*z,(y+20)*z],radius=int(4*z),fill='white',outline='#333',width=max(1,int(z)))
        d.text(((x+11)*z,(y+10)*z),t,fill='#111',font=f,anchor='mm')
    im.save(f'{OUT}/{n}.jpg',quality=80)
J=[]
def O(*a,**k): J.append((one,a,k))
def M(*a,**k): J.append((comp,a,k))
# 第 1 章 臺灣的地名文化
M('3b1-01',830,365,2,[('1',7,(260,252,606,617),0,0),('1',8,(0,252,484,617),346,0)])
O('3b1-02','1',9,(306,446,566,675),1100)
O('3b1-03','1',10,(312,145,552,730),900)
O('3b1-04','1',10,(30,0,606,168),1500,wipe=[((314,146,374,168),'#ffffff'),((354,146,444,168),'#eaf4f2')])
O('3b1-05','1',11,(36,66,216,386),900)
O('3b1-06','1',11,(52,480,552,702),1500)
O('3b1-07','1',12,(52,480,552,702),1500)
O('3b1-08','1',12,(391,0,606,132),1000)
O('3b1-09','1',13,(50,68,216,310),800,wipe=[((50,68,110,131),'white')])
O('3b1-10','1',13,(40,458,226,688),950)
O('3b1-11','1',13,(240,461,550,686),1200)
O('3b1-12','1',14,(62,440,352,540),1100)
O('3b1-13','1',14,(360,531,526,661),1000)
O('3b1-14','1',15,(56,66,216,258),850,wipe=[((56,68,108,132),'white')])
O('3b1-15','1',15,(56,520,552,687),1500)
O('3b1-16','1',16,(330,232,560,515),950,wipe=[((330,430,352,515),'#eef7fa')])
O('3b1-17','1',17,(402,240,539,420),850)
O('3b1-18','1',17,(250,472,539,680),1300)
O('3b1-19','1',18,(66,324,534,506),1400)
O('3b1-20','1',9,(56,149,202,360),750)
# 第 2 章 臺灣的農業發展與食品議題（含跨科活動的地理頁）
O('3b2-01','2',3,(55,468,552,688),1500)
O('3b2-02','2',4,(56,466,362,702),1200)
O('3b2-03','2',4,(362,478,552,582),1000)
O('3b2-04','2',4,(367,258,552,382),1000)
O('3b2-05','2',5,(0,208,224,504),900)
O('3b2-06','2',5,(130,486,560,726),1300,wipe=[((130,663,271,702),'white'),((130,486,226,506),'white')])
O('3b2-07','2',6,(372,130,580,325),900)
O('3b2-08','2',6,(56,388,576,688),1500)
O('3b2-09','2',7,(60,210,226,375),850)
O('3b2-10','2',7,(254,474,547,674),1100)
O('3b2-11','2',8,(56,456,370,672),1200)
O('3b2-12','2',8,(390,416,552,645),850)
O('3b2-13','2',9,(62,236,544,396),1400)
M('3b2-14',482,104,3,[('2',10,(56,398,290,502),0,0),('2',10,(316,398,552,502),246,0)])
O('3b2-15','2',10,(40,536,566,678),1400)
O('3b2-16','2',11,(297,462,552,700),1100)
O('3b2-17','2',12,(66,211,536,450),1400,wipe=[((66,211,132,247),'#f1f2f2')])
O('3b2-18','2',1,(90,205,540,630),1000)
M('3b2-19',310,111,3.4,[('ap',2,(366,228,531,339),0,0),('ap',2,(383,592,517,667),176,18)])
def run(j): j[0](*j[1],**(j[2] if len(j)>2 else {}))
if __name__=='__main__': list(ProcessPoolExecutor(4).map(run,J))
