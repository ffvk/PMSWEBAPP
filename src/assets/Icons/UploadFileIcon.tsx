const UploadImageIcon = () => (

    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 140 80"
        width="140"
        height="80"
    >
        <defs>
            <linearGradient id="blueGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#00BFFF" />
                <stop offset="100%" stop-color="#1F60CB" />
            </linearGradient>
        </defs>
        <rect
            x="5"
            y="24"
            rx="14"
            ry="14"
            width="130"
            height="36"
            fill="url(#blueGradient)"
            stroke="#1F60CB"
            stroke-width="2"
        />
        <polygon
            points="42,32 30,42 36,42 36,50 48,50 48,42 54,42"
            fill="white"
        />
        <text
            x="60"
            y="48"
            fill="white"
            font-size="13"
            font-family="Arial"
            font-weight="bold"
        >
            UPLOAD
        </text>
    </svg>

);

export default UploadImageIcon;
