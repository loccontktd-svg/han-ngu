from PIL import Image, ImageDraw, ImageFont
RED=(205,46,58); BLUE=(0,71,160)
def icon(n, maskable=False):
    im=Image.new("RGB",(n,n),BLUE); d=ImageDraw.Draw(im)
    s=0.62 if maskable else 0.74          # ô giấy trắng
    a=int(n*(1-s)/2); b=n-a
    d.rounded_rectangle([a,a,b,b],radius=int(n*0.06),fill=(255,255,255))
    # lưới 원고지 mờ
    for k in (1,2):
        x=a+(b-a)*k//3
        d.line([x,a,x,b],fill=(235,206,210),width=max(1,n//160)); d.line([a,x,b,x],fill=(235,206,210),width=max(1,n//160))
    f=ImageFont.truetype("C:/Windows/Fonts/malgunbd.ttf",int((b-a)*0.78))
    d.text((n/2,n/2),"한",font=f,fill=RED,anchor="mm")
    return im
icon(192).save("icon-192.png"); icon(512).save("icon-512.png"); icon(180).save("icon-180.png")
icon(512,True).save("icon-maskable.png")
