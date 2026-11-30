export default{content:['./index.html','./src/**/*.{ts,tsx}'],theme:{extend:{
colors:{ink:'#050505',cream:'#F5F2EA',pink:'#FF5FBF','pink-deep':'#C2187A','vinyl-red':'#B53A3A',smoke:'rgba(245,242,234,0.6)'},
fontFamily:{display:['"Archivo Black"','sans-serif'],serif:['"Instrument Serif"','serif'],ui:['"Space Grotesk"','sans-serif'],body:['"DM Sans"','sans-serif'],mono:['"DM Mono"','monospace']},
keyframes:{marquee:{to:{transform:'translateX(-50%)'}},spin:{to:{transform:'rotate(360deg)'}},eq:{'0%,100%':{height:'20%'},'50%':{height:'100%'}}},
animation:{marquee:'marquee 40s linear infinite',spin60:'spin 60s linear infinite',spinfast:'spin 12s linear infinite'}}}}
