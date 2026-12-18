import sys
import os
import re
import json
import argparse
from pypdf import PdfReader

def clean_text(t):
    if not t:
        return ""
    t = t.replace("\u2013", "-").replace("\u2014", "-")
    t = t.replace("\u2018", "'").replace("\u2019", "'")
    t = t.replace("\u201c", '"').replace("\u201d", '"')
    t = t.replace("\xa0", " ")
    return t.strip()

def parse_pdf(pdf_path):
    if not os.path.exists(pdf_path):
        raise FileNotFoundError(f"PDF file not found: {pdf_path}")

    reader = PdfReader(pdf_path)
    full_text = ""
    pages_text = []
    for page in reader.pages:
        txt = page.extract_text() or ""
        pages_text.append(txt)
        full_text += txt + "\n"

    norm_text = clean_text(full_text)

    is_brief = "ONBOARDING BRIEF" in norm_text.upper() or "BUSINESS PROFILE & OPERATIONS" in norm_text.upper()
    is_agreement = "CLIENT ONBOARDING & TERMS" in norm_text.upper() or "WEBSITE DEVELOPMENT FEE" in norm_text.upper()

    extracted = {
        "clientName": "",
        "company": "",
        "email": "",
        "phone": "",
        "service": "New E-commerce Website",
        "location": "Singapore",
        "answers": {},
        "agreementConfig": {}
    }

    # 1. Company / Brand
    m_comp = (
        re.search(r"Company\s*/\s*Brand\s*[:\n]\s*([^\n\r]+)", norm_text, re.IGNORECASE) or
        re.search(r"Client\s*/\s*Brand\s*[:\n]\s*([^\n\r]+)", norm_text, re.IGNORECASE) or
        re.search(r"CLIENT:\s*([A-Z0-9\s]+?)(?:\s*\([A-Z\s]+\)|\n|$)", norm_text) or
        re.search(r"GENERATED FOR\s+([A-Z0-9\s]+)", norm_text)
    )
    if m_comp:
        company = m_comp.group(1).strip()
        company = re.sub(r"\s*\(.*\)$", "", company).strip()
        extracted["company"] = company
        extracted["clientName"] = company

    # 2. Primary Contact
    m_contact = (
        re.search(r"Primary Contact\s*[:\n]\s*([^\n\r]+)", norm_text, re.IGNORECASE) or
        re.search(r"Authorized Client Signatory\s*[:\n]?\s*([^\n\r]+)?", norm_text, re.IGNORECASE) or
        re.search(r"Client Contact\s*[:\n]\s*([^\n\r]+)", norm_text, re.IGNORECASE)
    )
    if m_contact and m_contact.group(1):
        contact_val = m_contact.group(1).strip()
        if contact_val and not contact_val.startswith("Authorized") and not contact_val.startswith("Chat"):
            extracted["clientName"] = contact_val

    # 3. Direct Email
    m_email = re.search(r"[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+", norm_text)
    if m_email:
        extracted["email"] = m_email.group(0).strip()

    # 4. Telephone
    m_phone = (
        re.search(r"TELEPHONE\s*[:\n]\s*([+0-9\s\-()]{7,25})", norm_text, re.IGNORECASE) or
        re.search(r"Phone\s*[:\n]\s*([+0-9\s\-()]{7,25})", norm_text, re.IGNORECASE) or
        re.search(r"(?:\+65|\+62|\+1|\+44)\s*[0-9\s\-]{7,15}", norm_text)
    )
    if m_phone:
        extracted["phone"] = m_phone.group(1 if m_phone.lastindex else 0).strip()

    # 5. Location
    m_loc = (
        re.search(r"LOCATION\s*[:\n]\s*([^\n\r]+)", norm_text, re.IGNORECASE) or
        re.search(r"Location\s*[:\n]\s*([^\n\r]+)", norm_text, re.IGNORECASE) or
        re.search(r"\(([A-Z]{2})\)", norm_text)
    )
    if m_loc:
        loc_val = m_loc.group(1).strip()
        if loc_val.upper() == "SG":
            loc_val = "Singapore"
        elif loc_val.upper() == "ID":
            loc_val = "Indonesia"
        extracted["location"] = loc_val

    # 6. Industry
    m_ind = re.search(r"INDUSTRY\s*[:\n]\s*([^\n\r]+)", norm_text, re.IGNORECASE)
    industry = m_ind.group(1).strip() if m_ind else "E-commerce & Retail"

    # 7. Current Website
    m_cur_site = (
        re.search(r"CURRENT WEBSITE\s*[:\n]\s*([^\n\r]+)", norm_text, re.IGNORECASE) or
        re.search(r"Current Site\s*[:\n]\s*([^\n\r]+)", norm_text, re.IGNORECASE)
    )
    current_site = m_cur_site.group(1).strip() if m_cur_site else "None"
    if "None" in current_site or "New" in current_site:
        current_site = "None"

    # 8. Reference Website
    m_ref_site = (
        re.search(r"Reference Site\s*[:\n]\s*([^\n\r]+)", norm_text, re.IGNORECASE) or
        re.search(r"BENCHMARK\s*[:\n]\s*([^\n\r]+)", norm_text, re.IGNORECASE) or
        re.search(r"(?:ezie\.me|[a-zA-Z0-9-]+\.(?:com|me|co|io|sg))", norm_text, re.IGNORECASE)
    )
    ref_site = m_ref_site.group(1 if m_ref_site and m_ref_site.lastindex else 0).strip() if m_ref_site else "ezie.me"

    # 9. Primary Goal / Strategic Objectives
    m_goal = (
        re.search(r"Primary Goal\s*[:\n]\s*([^\n\r]+(?:\n[^\n\r]+){0,2})", norm_text, re.IGNORECASE) or
        re.search(r"PRIMARY GOAL\s*[:\n]\s*([^\n\r]+(?:\n[^\n\r]+){0,2})", norm_text, re.IGNORECASE) or
        re.search(r"STRATEGIC OBJECTIVES\s*[:\n]\s*([^\n\r]+(?:\n[^\n\r]+){0,2})", norm_text, re.IGNORECASE)
    )
    primary_goal = (
        clean_text(m_goal.group(1)) if m_goal
        else "Build a premium, aesthetic, and conversion-focused e-commerce website designed to support product discovery and purchases."
    )
    if "TARGET AUDIENCE" in primary_goal.upper():
        primary_goal = re.split(r"TARGET AUDIENCE", primary_goal, flags=re.IGNORECASE)[0].strip()

    # 10. Target Audience
    m_aud = (
        re.search(r"(?<!& )TARGET AUDIENCE\s*[:\n]\s*([^\n\r]+(?:\n[^\n\r]+){0,2})", norm_text, re.IGNORECASE) or
        re.search(r"Target Audience\s*[:\n]\s*([^\n\r]+(?:\n[^\n\r]+){0,2})", norm_text, re.IGNORECASE) or
        re.search(r"PRIMARY CUSTOMER PROFILE\s*[:\n]\s*([^\n\r]+(?:\n[^\n\r]+){0,2})", norm_text, re.IGNORECASE) or
        re.search(r"(Women aged[^\n\r.]+)", norm_text, re.IGNORECASE)
    )
    target_audience = (
        clean_text(m_aud.group(1)) if m_aud
        else "Women aged approximately 22-50 who value aesthetic, practicality, and quality."
    )
    if "BRAND &" in target_audience.upper() or "VISUAL DIRECTION" in target_audience.upper():
        target_audience = re.split(r"BRAND &|VISUAL DIRECTION", target_audience, flags=re.IGNORECASE)[0].strip()

    # 11. Primary Conversion Action
    m_action = re.search(r"PRIMARY CONVERSION ACTION(?:\s*\(KEY KPI\))?\s*[:\n]\s*([^\n\r]+)", norm_text, re.IGNORECASE)
    primary_action = m_action.group(1).strip() if m_action else "Online Product Purchases"

    # 12. Target Launch Date
    m_launch = (
        re.search(r"TARGET LAUNCH\s*:\s*([^\n\r.,;]+)", norm_text, re.IGNORECASE) or
        re.search(r"preferred launch target of(?: the)?\s*([^\n\r.,;]+(?:\s*[a-zA-Z]+)?)", norm_text, re.IGNORECASE) or
        re.search(r"TARGET COMPLETION & LAUNCH WINDOW\s*[:\n]\s*([^\n\r]+)", norm_text, re.IGNORECASE) or
        re.search(r"Launch Date\s*[:\n]\s*([^\n\r]+)", norm_text, re.IGNORECASE)
    )
    target_launch = clean_text(m_launch.group(1)) if m_launch else "First week of November"
    target_launch = target_launch.title() if target_launch.isupper() else target_launch

    # 13. Brand Direction Attributes
    personality_tags = []
    for word in ["Effortless", "Timeless", "Premium", "Aesthetic", "Practical", "Minimalist", "Modern", "Luxury", "Bold", "Warm", "Clean"]:
        if re.search(rf"\b{word}\b", norm_text, re.IGNORECASE):
            personality_tags.append(word)
    if not personality_tags:
        personality_tags = ["Effortless", "Timeless", "Premium", "Aesthetic", "Practical"]

    # 14. Visual Standards
    visual_standards = [
        "Clean and refined aesthetic",
        "No neon colors - restrained neutral palette",
        "Strong emphasis on product presentation and usability"
    ]
    m_avoid = re.search(r"STYLES OR VISUAL PATTERNS TO AVOID\s*[:\n]\s*([^\n\r]+)", norm_text, re.IGNORECASE)
    avoid_styles = m_avoid.group(1).strip() if m_avoid else "Neon colors, cluttered layouts, heavy drop shadows"

    # 15. Development Fee (IDR)
    m_fee = (
        re.search(r"IDR\s*([0-9]{1,3}(?:[,.][0-9]{3})+)", norm_text) or
        re.search(r"([0-9]{1,3}(?:[,.][0-9]{3})+)\s*IDR", norm_text)
    )
    dev_fee_idr = 20000000
    if m_fee:
        raw_num = m_fee.group(1).replace(",", "").replace(".", "")
        try:
            dev_fee_idr = int(raw_num)
        except:
            pass

    # 16. Document Reference
    m_ref = re.search(r"REF\s*:\s*([A-Z0-9\-_]+)", norm_text)
    doc_ref = m_ref.group(1).strip() if m_ref else f"NE-OB-2026-{(extracted['company'][:4] or 'CLNT').upper()}"

    city_country = extracted["location"].split(",")
    city = city_country[0].strip() if len(city_country) > 0 else "Singapore"
    country = city_country[1].strip() if len(city_country) > 1 else "Singapore"

    answers = {
        "businessName": extracted["company"] or "Client Brand",
        "industry": industry,
        "currentWebsiteUrl": current_site if current_site != "None" else "",
        "businessEmail": extracted["email"],
        "businessPhone": extracted["phone"],
        "businessCity": city,
        "businessCountry": country,
        "businessDescription": primary_goal,
        "primaryGoals": [primary_goal],
        "primaryAction": primary_action,
        "primaryCustomer": target_audience,
        "customerLocations": [country],
        "customerType": "B2C",
        "pricePositioning": "Premium",
        "brandPersonality": personality_tags,
        "avoidStyles": avoid_styles,
        "benchmarkWebsites": ref_site,
        "preferredLaunchDate": target_launch,
        "projectPriority": "Standard"
    }

    features = [
        "E-commerce Functionality",
        "Product Catalogue",
        "Online Payment Integration",
        "Shipping Configuration",
        "Analytics & Tracking",
        "Social Media Integration",
        "Newsletter / Email Functionality",
        "Customer Account Functionality",
        "Security & SSL Implementation",
        "Responsive Mobile Architecture"
    ]

    agreement_config = {
        "docRef": doc_ref,
        "clientBrand": extracted["company"] or "Client Brand",
        "clientLocation": extracted["location"] or "Singapore",
        "clientContactName": extracted["clientName"] or "Authorized Representative",
        "clientEmail": extracted["email"],
        "clientPhone": extracted["phone"],
        "projectType": extracted["service"],
        "currentWebsite": current_site,
        "referenceWebsite": ref_site,
        "primaryGoal": primary_goal,
        "targetAudience": target_audience,
        "brandDirection": personality_tags,
        "visualStandards": visual_standards,
        "features": features,
        "targetLaunchDate": target_launch,
        "developmentFeeIdr": dev_fee_idr,
        "maintenanceFeeStandardIdr": 3000000,
        "maintenanceFeeDiscountIdr": 1500000,
        "complimentaryMonths": 3
    }

    result = {
        "clientName": extracted["clientName"] or extracted["company"] or "Client Representative",
        "company": extracted["company"] or "Client Brand",
        "email": extracted["email"] or "client@example.com",
        "phone": extracted["phone"] or "",
        "service": extracted["service"],
        "status": "In Review",
        "answers": answers,
        "agreementConfig": agreement_config,
        "meta": {
            "isBrief": is_brief,
            "isAgreement": is_agreement,
            "pageCount": len(reader.pages)
        }
    }

    return result

def main():
    parser = argparse.ArgumentParser(description="Parse Onboarding Brief or Agreement PDF to JSON")
    parser.add_argument("--pdf", required=True, help="Path to the PDF file")
    parser.add_argument("--output", help="Optional path to output JSON file")
    args = parser.parse_args()

    try:
        data = parse_pdf(args.pdf)
        json_output = json.dumps(data, indent=2)
        if args.output:
            os.makedirs(os.path.dirname(os.path.abspath(args.output)), exist_ok=True)
            with open(args.output, "w", encoding="utf-8") as f:
                f.write(json_output)
            print(f"SUCCESS: Written to {args.output}")
        else:
            print(json_output)
    except Exception as e:
        print(f"ERROR: {str(e)}", file=sys.stderr)
        sys.exit(1)

if __name__ == "__main__":
    main()
