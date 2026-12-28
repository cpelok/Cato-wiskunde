import sys
K='#1F2533'
COLS=['#F2B632','#4FB0A5','#E8743B','#6FA3EC','#B98AE8']
def pencil(y,c,right):
    s=f'stroke="{K}" stroke-width="1" stroke-linejoin="round"'
    if right:
        return (f'<rect x="22" y="{y}" width="6" height="7" rx="1.6" fill="#F08AA0" {s}/>'
                f'<rect x="27" y="{y}" width="3.5" height="7" fill="#C5CAD3" {s}/>'
                f'<rect x="30.5" y="{y}" width="39.5" height="7" fill="{c}" {s}/>'
                f'<rect x="31" y="{y+1.3}" width="38.5" height="1.3" fill="#FFFFFF" opacity="0.45"/>'
                f'<path d="M70 {y} L78 {y+3.5} L70 {y+7} Z" fill="#F3D3A8" {s}/>'
                f'<path d="M75.4 {y+2.3} L78 {y+3.5} L75.4 {y+4.7} Z" fill="{K}"/>')
    return (f'<rect x="72" y="{y}" width="6" height="7" rx="1.6" fill="#F08AA0" {s}/>'
            f'<rect x="69.5" y="{y}" width="3.5" height="7" fill="#C5CAD3" {s}/>'
            f'<rect x="30" y="{y}" width="39.5" height="7" fill="{c}" {s}/>'
            f'<rect x="30.5" y="{y+1.3}" width="38.5" height="1.3" fill="#FFFFFF" opacity="0.45"/>'
            f'<path d="M30 {y} L22 {y+3.5} L30 {y+7} Z" fill="#F3D3A8" {s}/>'
            f'<path d="M24.6 {y+2.3} L22 {y+3.5} L24.6 {y+4.7} Z" fill="{K}"/>')
def hut():
    s=f'stroke="{K}" stroke-width="1.1" stroke-linejoin="round"'
    o=[f'<rect x="64" y="21" width="9" height="18" fill="#C8452F" {s}/>',
       f'<rect x="62.5" y="19.5" width="12" height="3.5" fill="#8A3A30" {s}/>',
       f'<path d="M50 15 L12 48 L88 48 Z" fill="#CFEAF8" fill-opacity="0.85" {s}/>',
       '<path d="M38 48 A12 12 0 0 1 62 48" fill="none" stroke="#5B8DB8" stroke-width="1"/>',
       '<circle cx="50" cy="48" r="1.4" fill="#5B8DB8"/>',
       '<path d="M18 48 V45 M22 48 V46 M26 48 V44.5 M30 48 V46 M34 48 V45 M66 48 V45 M70 48 V46 M74 48 V44.5 M78 48 V46 M82 48 V45 M50 25 V31" stroke="#5B8DB8" stroke-width="0.9"/>']
    for i,c in enumerate(COLS): o.append(pencil(48+7*i,c,i%2==0))
    o+= [f'<rect x="35" y="55.5" width="15" height="14" rx="1" fill="#EAF6FF" {s}/>',
         f'<path d="M42.5 55.5 V69.5 M35 62.5 H50" stroke="{K}" stroke-width="1"/>',
         f'<path d="M56 83 V68 Q61 63.5 66 68 V83 Z" fill="#7A4320" {s}/>',
         '<circle cx="63.6" cy="75.5" r="0.9" fill="#F2B632"/>']
    return ''.join(o)
def smoke():
    return (f'<g fill="none" stroke="{K}" stroke-linecap="round" stroke-width="2.1">'
            '<path d="M71 10.5 V17.5 M67.5 14 H74.5"/>'
            '<path d="M74.6 6.6 L78.4 10.4 M78.4 6.6 L74.6 10.4" opacity="0.8"/>'
            '<path d="M80 3.6 H84.6" opacity="0.6"/></g>')
def scene(k):
    # k = scale of hut+smoke around (50,52)
    rays=''.join(f'<path d="{d}"/>' for d in ["M50 55 L40 -10 L60 -10 Z","M50 55 L110 20 L110 45 Z","M50 55 L110 80 L100 110 Z","M50 55 L60 120 L40 120 Z","M50 55 L0 110 L-10 80 Z","M50 55 L-10 45 L-10 20 Z","M50 55 L15 -10 L-5 5 Z","M50 55 L105 -5 L85 -10 Z"])
    t=f'translate({50-55*k} {52-57.2*k+2.9*k}) scale({1.1*k})'
    t2=f'translate({50-50*k} {52-52*k}) scale({k})'
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="512" height="512">'
            '<rect width="100" height="100" fill="#F2B632"/>'
            f'<g fill="#F7CB5C">{rays}</g>'
            f'<g transform="{t2}"><ellipse cx="50" cy="89.6" rx="34" ry="3" fill="#D9981C"/></g>'
            f'<g transform="{t}">{hut()}</g>'
            f'<g transform="{t2}">{smoke()}</g></svg>')
open(sys.argv[1],'w').write(scene(1.0))
open(sys.argv[2],'w').write(scene(0.78))
