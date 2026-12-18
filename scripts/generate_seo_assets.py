import os
import sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter

def create_favicons():
    print("Generating favicon suite...")
    src_icon_path = "public/FAVICON-1.png"
    if not os.path.exists(src_icon_path):
        raise FileNotFoundError(f"Source icon not found: {src_icon_path}")
    
    src = Image.open(src_icon_path).convert("RGBA")
    
    # Generate multi-size favicon.ico (16, 32, 48)
    src.save("public/favicon.ico", format="ICO", sizes=[(16, 16), (32, 32), (48, 48)])
    src.save("app/favicon.ico", format="ICO", sizes=[(16, 16), (32, 32), (48, 48)])
    print("Saved public/favicon.ico and app/favicon.ico with multi-resolution (16, 32, 48)")

    # Standard PNG favicons
    png_16 = src.resize((16, 16), Image.Resampling.LANCZOS)
    png_16.save("public/favicon-16x16.png", format="PNG", optimize=True)

    png_32 = src.resize((32, 32), Image.Resampling.LANCZOS)
    png_32.save("public/favicon-32x32.png", format="PNG", optimize=True)

    # Apple Touch Icon (180x180)
    # Apple guidelines recommend slight padding on a background or crisp full icon
    apple_icon = src.resize((180, 180), Image.Resampling.LANCZOS)
    apple_icon.save("public/apple-touch-icon.png", format="PNG", optimize=True)
    apple_icon.save("app/apple-icon.png", format="PNG", optimize=True)
    print("Saved apple-touch-icon.png (180x180)")

    # Android Chrome icons (192x192, 512x512)
    android_192 = src.resize((192, 192), Image.Resampling.LANCZOS)
    android_192.save("public/android-chrome-192x192.png", format="PNG", optimize=True)

    android_512 = src.resize((512, 512), Image.Resampling.LANCZOS)
    android_512.save("public/android-chrome-512x512.png", format="PNG", optimize=True)
    android_512.save("app/icon.png", format="PNG", optimize=True)
    print("Saved android-chrome-192/512 and app/icon.png")


def create_og_images():
    print("Generating Open Graph and Social Share banners...")
    bg_path = r"C:\Users\user\.gemini\antigravity\brain\25fa779d-f11d-4743-ae1d-1a0557ada17b\novaera_og_background_clean_left_1794540264649.jpg"
    if not os.path.exists(bg_path):
        # Fallback to alternate generated image if needed
        bg_path = r"C:\Users\user\.gemini\antigravity\brain\25fa779d-f11d-4743-ae1d-1a0557ada17b\novaera_og_background_1794540246545.jpg"
    
    bg = Image.open(bg_path).convert("RGBA")
    
    # Target size: 1200 x 630
    target_w, target_h = 1200, 630
    
    # Crop / Resize background to fill 1200x630
    bg_ratio = bg.width / bg.height
    target_ratio = target_w / target_h
    
    if bg_ratio > target_ratio:
        # Background is wider: scale by height
        new_h = target_h
        new_w = int(bg.width * (target_h / bg.height))
    else:
        new_w = target_w
        new_h = int(bg.height * (target_w / bg.width))
        
    bg_resized = bg.resize((new_w, new_h), Image.Resampling.LANCZOS)
    
    # Center crop to 1200x630
    left = (new_w - target_w) // 2
    top = (new_h - target_h) // 2
    canvas = bg_resized.crop((left, top, left + target_w, top + target_h))
    
    # Overlay a subtle dark gradient on the left half to ensure text readability
    overlay = Image.new("RGBA", (target_w, target_h), (0, 0, 0, 0))
    draw_ov = ImageDraw.Draw(overlay)
    
    # Left-to-right gradient: dark obsidian #0A0A0A (opacity 0.85 on far left -> 0.4 at x=750 -> 0 at x=1100)
    for x in range(target_w):
        if x < 400:
            alpha = int(220)
        elif x < 850:
            factor = (x - 400) / 450.0
            alpha = int(220 * (1 - factor * 0.75))
        else:
            factor = min(1.0, (x - 850) / 350.0)
            alpha = int(55 * (1 - factor))
        draw_ov.line([(x, 0), (x, target_h)], fill=(10, 10, 10, alpha))
    
    canvas = Image.alpha_composite(canvas, overlay)
    draw = ImageDraw.Draw(canvas)
    
    # Load fonts
    font_bold_path = "C:/Windows/Fonts/Inter-Bold.ttf"
    font_black_path = "C:/Windows/Fonts/Inter-Black.ttf"
    font_semi_path = "C:/Windows/Fonts/Inter-SemiBold.ttf"
    font_medium_path = "C:/Windows/Fonts/Inter-Medium.ttf"
    
    f_brand = ImageFont.truetype(font_black_path, 28)
    f_tag = ImageFont.truetype(font_bold_path, 12)
    f_badge = ImageFont.truetype(font_bold_path, 13)
    f_h1 = ImageFont.truetype(font_black_path, 52)
    f_sub = ImageFont.truetype(font_medium_path, 22)
    f_pill = ImageFont.truetype(font_semi_path, 15)
    f_status = ImageFont.truetype(font_medium_path, 15)
    f_domain = ImageFont.truetype(font_black_path, 24)
    
    # Load brand icon squircle
    icon_src = Image.open("public/FAVICON-1.png").convert("RGBA")
    icon_size = 56
    icon_resized = icon_src.resize((icon_size, icon_size), Image.Resampling.LANCZOS)
    
    # 1. Top Navbar / Brand Line
    start_x = 75
    start_y = 65
    canvas.paste(icon_resized, (start_x, start_y), icon_resized)
    
    # "NOVAERA"
    draw.text((start_x + icon_size + 16, start_y + 11), "NOVAERA", font=f_brand, fill=(255, 255, 255, 255))
    
    # Vertical pipe divider
    draw.line([(start_x + icon_size + 172, start_y + 16), (start_x + icon_size + 172, start_y + 40)], fill=(80, 80, 80, 255), width=1)
    
    # "CREATIVE & PERFORMANCE"
    draw.text((start_x + icon_size + 188, start_y + 20), "CREATIVE & PERFORMANCE", font=f_tag, fill=(242, 106, 85, 255))
    
    # Right pill badge: "SINGAPORE & SE ASIA"
    pill_text = "SINGAPORE & SE ASIA"
    bbox = draw.textbbox((0, 0), pill_text, font=f_badge)
    pw, ph = bbox[2] - bbox[0], bbox[3] - bbox[1]
    px, py = 1200 - 75 - pw - 32, start_y + 10
    
    # Badge background & border
    draw.rounded_rectangle([px, py, px + pw + 32, py + ph + 18], radius=8, fill=(242, 106, 85, 28), outline=(242, 106, 85, 180), width=1)
    draw.text((px + 16, py + 9), pill_text, font=f_badge, fill=(242, 106, 85, 255))
    
    # 2. Main Headline (y=165)
    h_y = 168
    draw.text((start_x, h_y), "Creative, Digital &", font=f_h1, fill=(255, 255, 255, 255))
    draw.text((start_x, h_y + 64), "Performance Growth Systems", font=f_h1, fill=(242, 106, 85, 255))
    
    # 3. Subtitle / Value proposition (y=318)
    sub_y = 315
    draw.text((start_x, sub_y), "Scalable visibility architectures, high-yield Meta ad pipelines,", font=f_sub, fill=(212, 212, 216, 255))
    draw.text((start_x, sub_y + 34), "and bespoke digital infrastructure for modern enterprises.", font=f_sub, fill=(161, 161, 170, 255))
    
    # 4. Service Feature Pills (y=415)
    features = [
        "Brand Visibility",
        "Performance Meta Ads",
        "Shopify & Web Apps",
        "Automated Pipelines"
    ]
    cur_x = start_x
    pill_y = 412
    for feat in features:
        tbox = draw.textbbox((0, 0), feat, font=f_pill)
        fw, fh = tbox[2] - tbox[0], tbox[3] - tbox[1]
        
        # Pill container
        draw.rounded_rectangle([cur_x, pill_y, cur_x + fw + 32, pill_y + fh + 16], radius=20, fill=(26, 26, 26, 220), outline=(55, 55, 55, 220), width=1)
        
        # Orange dot indicator
        draw.ellipse([cur_x + 12, pill_y + (fh + 16) // 2 - 3, cur_x + 18, pill_y + (fh + 16) // 2 + 3], fill=(242, 106, 85, 255))
        
        draw.text((cur_x + 24, pill_y + 8), feat, font=f_pill, fill=(245, 245, 245, 255))
        cur_x += fw + 44
        
    # 5. Bottom Status Bar & Domain (y=535)
    bot_y = 535
    # Thin divider line above footer
    draw.line([(start_x, bot_y - 20), (1200 - start_x, bot_y - 20)], fill=(45, 45, 45, 200), width=1)
    
    # Status on left
    draw.ellipse([start_x, bot_y + 7, start_x + 8, bot_y + 15], fill=(34, 197, 94, 255))  # Green active indicator
    draw.text((start_x + 18, bot_y + 3), "Verified Growth Architecture • Enterprise Grade", font=f_status, fill=(161, 161, 170, 255))
    
    # Domain on right: "novaera.sg"
    dom_text = "novaera.sg"
    dbox = draw.textbbox((0, 0), dom_text, font=f_domain)
    dw = dbox[2] - dbox[0]
    draw.text((1200 - start_x - dw, bot_y - 2), dom_text, font=f_domain, fill=(255, 255, 255, 255))
    
    # Convert to RGB for JPEG save
    canvas_rgb = canvas.convert("RGB")
    
    # Save standard JPEG (Target: < 250KB for WhatsApp compatibility)
    canvas_rgb.save("public/og-image.jpg", format="JPEG", quality=88, optimize=True, progressive=False)
    canvas_rgb.save("app/opengraph-image.jpg", format="JPEG", quality=88, optimize=True, progressive=False)
    canvas_rgb.save("app/twitter-image.jpg", format="JPEG", quality=88, optimize=True, progressive=False)
    
    # Save standard PNG
    canvas.save("public/og-image.png", format="PNG", optimize=True)
    print("Saved public/og-image.jpg, public/og-image.png, app/opengraph-image.jpg")
    
    # 6. Generate Square 1:1 OG Image (800x800) for WhatsApp square thumbnails
    create_square_og(bg, icon_src)


def create_square_og(bg, icon_src):
    print("Generating square 1:1 OG image (800x800)...")
    sq_size = 800
    
    # Resize bg to cover 800x800
    bg_resized = bg.resize((int(bg.width * (sq_size / bg.height)), sq_size), Image.Resampling.LANCZOS)
    left = (bg_resized.width - sq_size) // 2
    canvas = bg_resized.crop((left, 0, left + sq_size, sq_size))
    
    # Dark overlay for clear contrast
    overlay = Image.new("RGBA", (sq_size, sq_size), (10, 10, 10, 185))
    canvas = Image.alpha_composite(canvas, overlay)
    draw = ImageDraw.Draw(canvas)
    
    font_bold_path = "C:/Windows/Fonts/Inter-Bold.ttf"
    font_black_path = "C:/Windows/Fonts/Inter-Black.ttf"
    font_semi_path = "C:/Windows/Fonts/Inter-SemiBold.ttf"
    font_medium_path = "C:/Windows/Fonts/Inter-Medium.ttf"
    
    f_brand = ImageFont.truetype(font_black_path, 40)
    f_badge = ImageFont.truetype(font_bold_path, 13)
    f_h1 = ImageFont.truetype(font_black_path, 46)
    f_sub = ImageFont.truetype(font_medium_path, 22)
    f_pill = ImageFont.truetype(font_semi_path, 16)
    f_domain = ImageFont.truetype(font_black_path, 26)
    
    # Centered Logo Mark
    icon_size = 110
    icon_resized = icon_src.resize((icon_size, icon_size), Image.Resampling.LANCZOS)
    canvas.paste(icon_resized, ((sq_size - icon_size) // 2, 70), icon_resized)
    
    # "NOVAERA"
    bbox = draw.textbbox((0, 0), "NOVAERA", font=f_brand)
    bw = bbox[2] - bbox[0]
    draw.text(((sq_size - bw) // 2, 205), "NOVAERA", font=f_brand, fill=(255, 255, 255, 255))
    
    # Badge: SINGAPORE & SE ASIA
    badge_text = "SINGAPORE & SE ASIA • GROWTH SYSTEMS"
    bbox = draw.textbbox((0, 0), badge_text, font=f_badge)
    pw = bbox[2] - bbox[0]
    px = (sq_size - pw - 30) // 2
    draw.rounded_rectangle([px, 268, px + pw + 30, 268 + 32], radius=16, fill=(242, 106, 85, 30), outline=(242, 106, 85, 200), width=1)
    draw.text((px + 15, 276), badge_text, font=f_badge, fill=(242, 106, 85, 255))
    
    # Title
    t1 = "Creative, Digital &"
    t2 = "Performance Growth"
    bb1 = draw.textbbox((0, 0), t1, font=f_h1)
    bb2 = draw.textbbox((0, 0), t2, font=f_h1)
    draw.text(((sq_size - (bb1[2] - bb1[0])) // 2, 335), t1, font=f_h1, fill=(255, 255, 255, 255))
    draw.text(((sq_size - (bb2[2] - bb2[0])) // 2, 395), t2, font=f_h1, fill=(242, 106, 85, 255))
    
    # Subtitle
    sub = "Scale visibility, client acquisition & digital infrastructure."
    sbb = draw.textbbox((0, 0), sub, font=f_sub)
    draw.text(((sq_size - (sbb[2] - sbb[0])) // 2, 475), sub, font=f_sub, fill=(212, 212, 216, 255))
    
    # Pill with core pillars
    pillars = "Visibility  •  Meta Ads  •  Pipelines  •  Next.js"
    pbb = draw.textbbox((0, 0), pillars, font=f_pill)
    plw = pbb[2] - pbb[0]
    plx = (sq_size - plw - 40) // 2
    draw.rounded_rectangle([plx, 545, plx + plw + 40, 545 + 44], radius=22, fill=(20, 20, 20, 240), outline=(60, 60, 60, 220), width=1)
    draw.text((plx + 20, 557), pillars, font=f_pill, fill=(255, 255, 255, 255))
    
    # Domain footer
    dom = "novaera.sg"
    dbb = draw.textbbox((0, 0), dom, font=f_domain)
    draw.text(((sq_size - (dbb[2] - dbb[0])) // 2, 690), dom, font=f_domain, fill=(255, 255, 255, 255))
    
    canvas_rgb = canvas.convert("RGB")
    canvas_rgb.save("public/og-image-square.jpg", format="JPEG", quality=88, optimize=True, progressive=False)
    print("Saved public/og-image-square.jpg")


if __name__ == "__main__":
    create_favicons()
    create_og_images()
    print("SEO assets generation complete!")
