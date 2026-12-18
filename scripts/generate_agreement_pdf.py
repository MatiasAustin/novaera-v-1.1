import sys
import os
import json
import argparse
from playwright.sync_api import sync_playwright

CHROME_PATH = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
WORKSPACE = os.path.dirname(SCRIPT_DIR)
TEMPLATE_FILE = os.path.join(SCRIPT_DIR, "agreement_template.html")

def format_idr(val):
    try:
        return f"IDR {int(val):,}"
    except:
        return "IDR 0"

def format_sgd(val):
    try:
        return f"SGD {int(val):,}"
    except:
        return "SGD 0"

def render_html(config):
    with open(TEMPLATE_FILE, "r", encoding="utf-8") as f:
        html = f.read()

    brand = config.get("clientBrand", "Dearlencia")
    brand_upper = brand.upper()
    loc = config.get("clientLocation", "Singapore")
    loc_upper = loc.upper()
    doc_ref = config.get("docRef", "NE-OB-2026-DEAR")
    proj_type = config.get("projectType", "New E-commerce Website")
    cur_site = config.get("currentWebsite", "None")
    ref_site = config.get("referenceWebsite", "ezie.me")
    launch_date = config.get("targetLaunchDate", "First week of November")
    contact = config.get("clientContactName", "Authorized Client Signatory")

    dev_fee_idr = config.get("developmentFeeIdr", 20000000)
    exchange_rate = config.get("exchangeRate", 13900)
    dev_fee_sgd = config.get("developmentFeeSgd") or round(dev_fee_idr / (exchange_rate or 13900))

    maint_std_idr = config.get("maintenanceFeeStandardIdr", 3000000)
    maint_disc_idr = config.get("maintenanceFeeDiscountIdr", 1500000)
    maint_std_sgd = round(maint_std_idr / (exchange_rate or 13900))
    maint_disc_sgd = config.get("maintenanceFeeDiscountSgd") or round(maint_disc_idr / (exchange_rate or 13900))
    comp_months = config.get("complimentaryMonths", 3)

    # Goal & audience overrides if provided
    goal = config.get("primaryGoal")
    audience = config.get("targetAudience")

    # Replace key placeholders
    replacements = [
        ("REF: NE-OB-2026-DL", f"REF: {doc_ref}"),
        ("CLIENT: DEARLENCIA (SG)", f"CLIENT: {brand_upper} ({loc_upper})"),
        ("DEARLENCIA (SINGAPORE)", f"{brand_upper} ({loc_upper})"),
        ("<strong>Dearlencia</strong>", f"<strong>{brand}</strong>"),
        ("(Dearlencia)", f"({brand})"),
        ("<div class=\"info-value\">Singapore</div>", f'<div class="info-value">{loc}</div>'),
        ("<div class=\"info-value\">New E-commerce Website</div>", f'<div class="info-value">{proj_type}</div>'),
        ("<div class=\"info-value\">None (New Digital Build)</div>", f'<div class="info-value">{cur_site}</div>'),
        ("<div class=\"info-value\">None</div>", f'<div class="info-value">{cur_site}</div>'),
        ("ezie.me", ref_site),
        ("IDR 20,000,000", format_idr(dev_fee_idr)),
        ("IDR 3,000,000", format_idr(maint_std_idr)),
        ("IDR 1,500,000", format_idr(maint_disc_idr)),
        ("3 Months", f"{comp_months} Months"),
        ("free of charge for 3 months", f"free of charge for {comp_months} months"),
        ("First week of November", launch_date),
        ("indicated a preferred launch target of the first week of November", f"indicated a preferred launch target of {launch_date}"),
        ("TARGET LAUNCH: 1ST WEEK OF NOVEMBER", f"TARGET LAUNCH: {launch_date.upper()}"),
        ("GENERATED FOR DEARLENCIA", f"GENERATED FOR {brand_upper}"),
        ("<div class=\"sign-line font-mono\">Authorized Client Signatory</div>", f'<div class="sign-line font-mono">{contact}</div>'),
        ("LOCATION: SINGAPORE", f"LOCATION: {loc_upper}"),
    ]

    for old, new in replacements:
        html = html.replace(old, new)

    if goal:
        html = html.replace(
            "Build a premium, aesthetic, and conversion-focused e-commerce website designed to support product discovery and purchases.",
            goal
        )
    if audience:
        html = html.replace(
            "Women aged approximately 22–50 who value aesthetic, practicality, and quality.",
            audience
        )

    return html

def generate_pdf(config, output_pdf_path):
    html_content = render_html(config)
    temp_html = os.path.join(WORKSPACE, "scratch", "temp_pdf_render.html")
    os.makedirs(os.path.dirname(temp_html), exist_ok=True)
    with open(temp_html, "w", encoding="utf-8") as f:
        f.write(html_content)

    with sync_playwright() as p:
        browser_args = {"headless": True}
        if os.path.exists(CHROME_PATH):
            browser_args["executable_path"] = CHROME_PATH

        browser = p.chromium.launch(**browser_args)
        page = browser.new_page()
        page.goto(f"file:///{os.path.abspath(temp_html).replace(chr(92), '/')}", wait_until="networkidle")

        os.makedirs(os.path.dirname(os.path.abspath(output_pdf_path)), exist_ok=True)
        page.pdf(
            path=output_pdf_path,
            format="A4",
            print_background=True,
            margin={"top": "0mm", "bottom": "0mm", "left": "0mm", "right": "0mm"}
        )
        browser.close()

    if os.path.exists(temp_html):
        try:
            os.remove(temp_html)
        except:
            pass

    return output_pdf_path

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--submission-id", help="Submission ID to load from data file")
    parser.add_argument("--config-file", help="Path to JSON file with config")
    parser.add_argument("--config-json", help="Raw JSON string with config overrides")
    parser.add_argument("--output", required=True, help="Destination PDF file path")
    args = parser.parse_args()

    config = {}
    if args.submission_id:
        data_file = os.path.join(WORKSPACE, "data", "onboarding_submissions.json")
        if os.path.exists(data_file):
            try:
                with open(data_file, "r", encoding="utf-8") as f:
                    subs = json.load(f)
                    for s in subs:
                        if s.get("id") == args.submission_id:
                            config = s.get("agreementConfig") or {}
                            if not config.get("clientBrand"):
                                config["clientBrand"] = s.get("company") or s.get("clientName")
                            if not config.get("clientContactName"):
                                config["clientContactName"] = s.get("clientName")
                            break
            except Exception as e:
                print(f"Error loading submission: {e}", file=sys.stderr)

    if args.config_file and os.path.exists(args.config_file):
        try:
            with open(args.config_file, "r", encoding="utf-8") as f:
                overrides = json.load(f)
                config.update(overrides)
        except Exception as e:
            print(f"Error loading config file: {e}", file=sys.stderr)
    elif args.config_json:
        try:
            overrides = json.loads(args.config_json)
            config.update(overrides)
        except Exception as e:
            print(f"Error parsing config json: {e}", file=sys.stderr)

    out_path = os.path.abspath(args.output)
    result = generate_pdf(config, out_path)
    print(f"SUCCESS: {result}")

if __name__ == "__main__":
    main()
