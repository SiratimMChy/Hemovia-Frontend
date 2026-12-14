import QRCode from 'qrcode';
import { LOGO_PATH, POSTER_FONT } from './posterConfig';

export const roundRect = (ctx, x, y, w, h, r) => {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
};

export const drawLogo = (ctx, x, y, size, tileBg, iconColor) => {
    roundRect(ctx, x, y, size, size, size * 0.22);
    ctx.fillStyle = tileBg;
    ctx.fill();
    ctx.save();
    const s = size / 32;
    ctx.translate(x + 4 * s, y + 4 * s);
    ctx.scale(s, s);
    ctx.fillStyle = iconColor;
    ctx.fill(new Path2D(LOGO_PATH));
    ctx.restore();
};

export const wrapLines = (ctx, text, maxWidth, maxLines = 2) => {
    const words = String(text).trim().split(/\s+/);
    const lines = [];
    let current = '';
    for (const word of words) {
        const test = current ? `${current} ${word}` : word;
        if (ctx.measureText(test).width > maxWidth && current) {
            lines.push(current);
            current = word;
            if (lines.length === maxLines - 1) break;
        } else {
            current = test;
        }
    }
    if (lines.length < maxLines && current) lines.push(current);
    if (lines.length === maxLines && lines.join(' ').split(/\s+/).length < words.length) {
        let last = lines[maxLines - 1];
        while (ctx.measureText(`${last}...`).width > maxWidth && last.length > 0) last = last.slice(0, -1);
        lines[maxLines - 1] = `${last.trim()}...`;
    }
    return lines.length ? lines : ['-'];
};

export const drawFooterWithQr = async (ctx, c, hostLabel, signupUrl) => {
    ctx.fillStyle = '#f9fafb';
    ctx.fillRect(0, 1208, 1080, 142);
    ctx.strokeStyle = '#e5e7eb';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 1208);
    ctx.lineTo(1080, 1208);
    ctx.stroke();

    drawLogo(ctx, 52, 1236, 42, '#dc2626', '#ffffff');
    ctx.fillStyle = '#111827';
    ctx.font = `700 28px ${POSTER_FONT}`;
    ctx.fillText(`${c.footerBrand} · ${hostLabel}`, 108, 1266);
    ctx.fillStyle = '#6b7280';
    ctx.font = `500 21px ${POSTER_FONT}`;
    ctx.fillText(c.footerLine, 52, 1310);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#111827';
    ctx.font = `700 22px ${POSTER_FONT}`;
    ctx.fillText(c.qrTitle, 898, 1272);
    ctx.fillStyle = '#6b7280';
    ctx.font = `500 19px ${POSTER_FONT}`;
    ctx.fillText(c.qrSub, 898, 1304);
    ctx.textAlign = 'left';

    const qrCanvas = document.createElement('canvas');
    await QRCode.toCanvas(qrCanvas, signupUrl, {
        width: 106,
        margin: 1,
        errorCorrectionLevel: 'M',
        color: { dark: '#111827', light: '#ffffff' },
    });

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(916, 1222, 114, 114);
    ctx.strokeStyle = '#d1d5db';
    ctx.lineWidth = 2;
    ctx.strokeRect(916, 1222, 114, 114);
    ctx.drawImage(qrCanvas, 920, 1226, 106, 106);
};
