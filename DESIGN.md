# FAZZAA V5 — design decisions
Saudi corporate mobility ecosystem. Primary conversion: partner inquiry. Secondary: browse services and download provider app. Four actual pages. No invented performance statistics, user reviews, accreditation, or coverage guarantees.

## Art direction
Reference priority: existing FAZZAA Figma design for components; supplied Finexa for photo/text composition; Najm and Anjad as requested information architecture references (Najm denied access; Anjad search describes a radiation consultancy, not roadside assistance); Awwwards and MotionSites/Reelmark as motion inspiration, not copied source. TasteSkill, Hallmark, UI/UX Pro Max and TypeUI were consulted via available documentation; some supplied URLs could not be opened. No assertion that any skill was installed.

## Design system
Bukra Regular/Medium/SemiBold only. Original brand palette #101927 / #F37423 / #65768C / #F5F7FA. No tiny eyebrows or invented stats. Services retain approved portrait proportions and alternating original brand backgrounds; darkened orange header area is an intentional legibility adjustment. Product PNGs are all the original user-provided images. Alpha-preserving cropped WebP copies are for performance. Use the supplied outline.svg directly. Hero uses the supplied aerial road photo with text in negative space. B2B uses a keyboard-accessible sector selector and the application download uses the original product mockup.

## Motion
GSAP 3.13 + ScrollTrigger declared in package.json. When installed, vendor.cjs copies official distribution to local assets. Motion.js implements entrance, scroll parallax, service stagger and pointer magnetic response. CSS/Web Animations fallback works without network; reduced-motion respected. Npm registry blocked during this build, so GSAP runtime was not exercised in this environment. No claim of exact Reelmark animation or Awwwards equivalence.

## Before deployment
Set real form delivery credentials and enable submission only after testing. Confirm store URLs and app scope. Reference logos hidden by default; enable only after authorization. Supply licensed Bukra fonts via existing fonts script. No font binaries distributed in ZIP.
