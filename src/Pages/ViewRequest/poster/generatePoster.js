import { GROUP_NAMES, PHONE_PATH, POSTER_COPY, POSTER_FONT } from './posterConfig';
import { drawFooterWithQr, drawLogo, roundRect, wrapLines } from './posterCanvas';

export const downloadRequestPoster = async (requestData, lang = 'bn') => {
    const c = POSTER_COPY[lang] || POSTER_COPY.bn;
    const group = requestData.bloodGroup || '-';
    const groupName = GROUP_NAMES[lang]?.[group];
    const groupLabel = groupName ? `${group} (${groupName})` : group;
    const address = [requestData.fullAddress, requestData.recipientUpazila, requestData.recipientDistrict].filter(Boolean).join(', ');
    const schedule = [requestData.donationDate, requestData.donationTime || c.flexible].filter(Boolean).join(', ');
    const baseUrl = typeof window !== 'undefined' && window.location.hostname !== 'localhost'
        ? window.location.origin
        : 'https://hemovia.vercel.app';

    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1350;
    const ctx = canvas.getContext('2d');
    const W = 1080;

    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, W, 1350);

    // Header
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(0, 0, W, 140);
    drawLogo(ctx, 52, 30, 80, '#ffffff', '#dc2626');
    ctx.fillStyle = '#ffffff';
    ctx.font = `800 42px ${POSTER_FONT}`;
    ctx.fillText(c.brand, 154, 70);
    ctx.fillStyle = '#fee2e2';
    ctx.font = `500 24px ${POSTER_FONT}`;
    ctx.fillText(c.brandSub, 156, 106);

    ctx.font = `700 25px ${POSTER_FONT}`;
    const tagW = ctx.measureText(c.tag).width + 48;
    roundRect(ctx, W - 52 - tagW, 44, tagW, 52, 12);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.fillStyle = '#dc2626';
    ctx.textAlign = 'center';
    ctx.fillText(c.tag, W - 52 - tagW / 2, 79);

    // Blood Group Box & Title
    ctx.font = `800 44px ${POSTER_FONT}`;
    const gBoxW = Math.max(116, ctx.measureText(group).width + 44);
    roundRect(ctx, 52, 200, gBoxW, 96, 18);
    ctx.fillStyle = '#dc2626';
    ctx.fill();
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ffffff';
    ctx.fillText(group, 52 + gBoxW / 2, 249);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';

    const textX = 52 + gBoxW + 28;
    ctx.fillStyle = '#111827';
    ctx.font = `800 46px ${POSTER_FONT}`;
    ctx.fillText(c.title, textX, 238);
    ctx.fillStyle = '#4b5563';
    ctx.font = `500 29px ${POSTER_FONT}`;
    ctx.fillText(c.subtitle(group), textX, 286);

    ctx.strokeStyle = '#e5e7eb';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, 356); ctx.lineTo(W, 356); ctx.stroke();

    // Detail Rows
    const rows = [
        [c.lblPatient, requestData.recipientName || c.fallback, 1],
        [c.lblGroup, groupLabel, 1],
        [c.lblHospital, requestData.hospitalName || c.fallback, 2],
        [c.lblAddress, address || c.fallback, 2],
        [c.lblDate, schedule || c.fallback, 1],
        [c.lblReason, requestData.requestMessage || c.defaultReason, 2],
    ];
    let y = 416;
    rows.forEach(([label, val, maxLines], idx) => {
        ctx.fillStyle = '#4b5563';
        ctx.font = `600 26px ${POSTER_FONT}`;
        ctx.fillText(label, 52, y);
        ctx.fillStyle = '#111827';
        ctx.font = `700 29px ${POSTER_FONT}`;
        const lines = wrapLines(ctx, val, 668, maxLines);
        lines.forEach((line, li) => ctx.fillText(line, 360, y + li * 38));
        const bottom = y + (lines.length - 1) * 38 + 26;
        if (idx < rows.length - 1) {
            ctx.strokeStyle = '#f1f5f9';
            ctx.beginPath(); ctx.moveTo(52, bottom); ctx.lineTo(W - 52, bottom); ctx.stroke();
        }
        y = bottom + 44;
    });

    // Contact Box & Tagline
    roundRect(ctx, 52, 940, W - 104, 138, 22);
    ctx.fillStyle = '#f9fafb'; ctx.fill();
    ctx.strokeStyle = '#e5e7eb'; ctx.stroke();
    roundRect(ctx, 86, 970, 78, 78, 18);
    ctx.fillStyle = '#fee2e2'; ctx.fill();
    ctx.save(); ctx.translate(107, 991); ctx.scale(1.5, 1.5);
    ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 2.2; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.stroke(new Path2D(PHONE_PATH)); ctx.restore();
    ctx.fillStyle = '#4b5563'; ctx.font = `600 25px ${POSTER_FONT}`;
    ctx.fillText(c.lblPhone, 192, 1000);
    ctx.fillStyle = '#111827'; ctx.font = `800 44px ${POSTER_FONT}`;
    ctx.fillText(requestData.mobile || c.fallback, 192, 1050);

    roundRect(ctx, 52, 1104, W - 104, 72, 16);
    ctx.fillStyle = '#fef2f2'; ctx.fill();
    ctx.fillStyle = '#b91c1c'; ctx.font = `700 28px ${POSTER_FONT}`;
    ctx.textAlign = 'center'; ctx.fillText(c.tagline, W / 2, 1150); ctx.textAlign = 'left';

    await drawFooterWithQr(ctx, c, baseUrl.replace(/^https?:\/\//, ''), `${baseUrl}/Signup`);
    const link = document.createElement('a');
    link.download = `hemovia-poster-${lang}-${String(group).replace(/[^a-zA-Z0-9+-]/g, '') || 'blood'}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
};
