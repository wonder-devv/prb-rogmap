const Icon = `<svg
class="vital-spinner"
xmlns="http://www.w3.org/2000/svg"
width="50"
height="50"
viewBox="0 0 200 200"
fill="none"
color="#3f51b5"
>
<defs>
<linearGradient id="spinner-secondHalf">
<stop offset="0%" stop-opacity="0" stop-color="#B8B8B8" />
<stop offset="100%" stop-opacity="0.45" stop-color="#00CDFF" />
</linearGradient>
<linearGradient id="spinner-firstHalf">
<stop offset="0%" stop-opacity="1" stop-color="#1080BF" />
<stop offset="100%" stop-opacity="0.5" stop-color="#33D1F9" />
</linearGradient>
</defs>

<g stroke-width="24">
<path stroke="url(#spinner-secondHalf)" d="M 12 100 A 88 88 0 0 1 188 100" />
<path stroke="url(#spinner-firstHalf)" d="M 188 100 A 88 88 0 0 1 12 100" />

<!-- 1deg extra path to have the round end cap -->
<path stroke="#1080BF" stroke-linecap="round" d="M 12 100 A 88 88 0 0 1 12 98" />
</g>
</svg>`

export default Icon
