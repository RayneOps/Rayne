# Image inventory

Every image in the portfolio, its archived original, and its public display copy. Originals are never re-encoded: they sit byte-for-byte in `archive/originals/`. Display copies are WebP (quality 82) resized to at most 1,400 px wide (1,600 px for the portrait), with aspect ratio preserved.

Migration was done by a one-off script that is not part of the site. Dimensions below come from `archive/image-map.json`.

## Structure

```
archive/originals/          byte-identical originals (not served)
public/images/profile/      portrait
public/images/projects/     project renders and screenshots
public/images/community/    service photographs (group photographs: consent pending)
public/images/certificates/ certificate images
public/images/products/     (reserved; no product screenshots verified yet)
public/images/experience/   (reserved)
public/images/leadership/   (reserved)
public/images/training/     (reserved)
public/images/awards/       (reserved)
public/images/events/       (reserved)
```

Empty folders are reserved so that future photographs have a clear home. They are not created until used.

## Inventory

| Original file | Archived original | Public display copy | Original px | Display px | Category | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `usman.jpg` | `archive/originals/usman.jpg` | `public/images/profile/usman-portrait.webp` | 1792×2400 | 1600×2143 | profile | Viewed: head-and-shoulders portrait, navy blazer, white shirt, office background. |
| `derby.JPG` | `archive/originals/derby.JPG` | `public/images/projects/derby-car-cad-render.webp` | 686×466 | 686×466 | projects | Viewed: rendered CAD model of a blue derby car. |
| `embeded.png` | `archive/originals/embeded.png` | `public/images/projects/perimeter-alarm-simulation.webp` | 1919×1017 | 1400×742 | projects | Viewed: SimulIDE simulation screenshot with circuit and code. |
| `interact.jpeg` | `archive/originals/interact.jpeg` | `public/images/community/rotary-interact-volunteering.webp` | 735×772 | 735×772 | community | Not visually re-checked in this pass; alt text and caption follow the original page label. |
| `rotary.jpeg` | `archive/originals/rotary.jpeg` | `public/images/community/rotary-club-service.webp` | 846×717 | 846×717 | community | Not visually re-checked in this pass; alt text and caption follow the original page label. |
| `red.jpg` | `archive/originals/red.jpg` | `public/images/community/nigerian-red-cross-activity.webp` | 539×563 | 539×563 | community | Not visually re-checked in this pass; alt text and caption follow the original page label. |
| `warif.JPG` | `archive/originals/warif.JPG` | `public/images/community/warif-men-as-allies.webp` | 1396×1094 | 1396×1094 | community | Not visually re-checked in this pass; alt text and caption follow the original page label. |
| `cross.jpg` | `archive/originals/cross.jpg` | `public/images/certificates/nigerian-red-cross-youth-leadership.webp` | 2064×3008 | 1400×2040 | certificates | Not visually re-checked in this pass; alt text and caption follow the original page label. |
| `yela.jpg` | `archive/originals/yela.jpg` | `public/images/certificates/yela-youth-entrepreneurship-academy.webp` | 1984×2876 | 1400×966 | certificates | Not visually re-checked in this pass; alt text and caption follow the original page label. |
| `iet.jpg` | `archive/originals/iet.jpg` | `public/images/certificates/iet-student-leadership-seminar.webp` | 2104×2960 | 1400×995 | certificates | Not visually re-checked in this pass; alt text and caption follow the original page label. |
| `kings.jpg` | `archive/originals/kings.jpg` | `public/images/certificates/lagos-dsva-positive-masculinity.webp` | 3016×2076 | 1400×964 | certificates | Not visually re-checked in this pass; alt text and caption follow the original page label. |
| `mathswork.png` | `archive/originals/mathswork.png` | `public/images/certificates/matlab-onramp.webp` | 1059×749 | 1059×749 | certificates | Not visually re-checked in this pass; alt text and caption follow the original page label. |
| `ceap.png` | `archive/originals/ceap.png` | `public/images/certificates/cybernovr-cybersecurity-education.webp` | 2000×1414 | 1400×990 | certificates | Not visually re-checked in this pass; alt text and caption follow the original page label. |
| `robotics.png` | `archive/originals/robotics.png` | `public/images/certificates/leeds-how-to-get-into-robotics.webp` | 982×759 | 982×759 | certificates | Not visually re-checked in this pass; alt text and caption follow the original page label. |
| `smart.png` | `archive/originals/smart.png` | `public/images/certificates/microsoft-work-smarter-with-excel.webp` | 826×638 | 826×638 | certificates | Not visually re-checked in this pass; alt text and caption follow the original page label. |
| `more.png` | `archive/originals/more.png` | `public/images/certificates/google-sheets-doing-more-with-sheets.webp` | 1000×779 | 1000×779 | certificates | Not visually re-checked in this pass; alt text and caption follow the original page label. |
| `chart.png` | `archive/originals/chart.png` | `public/images/certificates/google-sheets-charts-and-dashboards.webp` | 1087×843 | 1087×843 | certificates | Not visually re-checked in this pass; alt text and caption follow the original page label. |
| `sheet.png` | `archive/originals/sheet.png` | `public/images/certificates/google-sheets-foundation.webp` | 1006×774 | 1006×774 | certificates | Not visually re-checked in this pass; alt text and caption follow the original page label. |
| `mindset.png` | `archive/originals/mindset.png` | `public/images/certificates/hp-life-social-entrepreneurship.webp` | 1124×796 | 1124×796 | certificates | Not visually re-checked in this pass; alt text and caption follow the original page label. |
| `social.png` | `archive/originals/social.png` | `public/images/certificates/hp-life-digital-business-skills.webp` | 1122×788 | 1122×788 | certificates | Not visually re-checked in this pass; alt text and caption follow the original page label. |
| `digital.png` | `archive/originals/digital.png` | `public/images/certificates/hp-life-circular-economy.webp` | 1108×783 | 1108×783 | certificates | Not visually re-checked in this pass; alt text and caption follow the original page label. |
| `economy.png` | `archive/originals/economy.png` | `public/images/certificates/hp-life-small-business.webp` | 1103×776 | 1103×776 | certificates | Not visually re-checked in this pass; alt text and caption follow the original page label. |
| `business.png` | `archive/originals/business.png` | `public/images/certificates/hp-life-success-mindset.webp` | 1184×836 | 1184×836 | certificates | Not visually re-checked in this pass; alt text and caption follow the original page label. |
| `finance.png` | `archive/originals/finance.png` | `public/images/certificates/unicef-financial-risks-and-goals.webp` | 720×504 | 720×504 | certificates | Not visually re-checked in this pass; alt text and caption follow the original page label. |
| `365.png` | `archive/originals/365.png` | `public/images/certificates/microsoft-getting-started-ms365.webp` | 720×540 | 720×540 | certificates | Not visually re-checked in this pass; alt text and caption follow the original page label. |
| `plan.png` | `archive/originals/plan.png` | `public/images/certificates/microsoft-creating-a-business-plan.webp` | 720×540 | 720×540 | certificates | Not visually re-checked in this pass; alt text and caption follow the original page label. |
| `creativity.png` | `archive/originals/creativity.png` | `public/images/certificates/microsoft-unleash-creativity.webp` | 720×540 | 720×540 | certificates | Not visually re-checked in this pass; alt text and caption follow the original page label. |
| `computers.png` | `archive/originals/computers.png` | `public/images/certificates/microsoft-working-with-computers.webp` | 720×540 | 720×540 | certificates | Not visually re-checked in this pass; alt text and caption follow the original page label. |
| `online.png` | `archive/originals/online.png` | `public/images/certificates/microsoft-collaborating-online.webp` | 720×540 | 720×540 | certificates | Not visually re-checked in this pass; alt text and caption follow the original page label. |

## Rules applied

- **No AI-generated images** are used as substitutes for photographs. Every image is from the owner's own material.
- **Group photographs** (identifiable people) are kept out of public pages until consent is recorded. Currently the four community photographs are flagged `containsIdentifiablePeople` and are withheld from the public gallery and community page.
- **Captions** state only what is known. Dates and locations are shown only where confirmed.
- **Alt text** describes the visible content. Where an image has not been visually re-checked in this pass, its alt text follows the original page's label and should be checked against the picture.
- **Certificates** are verification images of the owner's certificates. Their issuers are listed on the Recognition page.

## Open items

- Re-check alt text for the community photographs and the certificate images against the pictures themselves.
- Confirm the date and location of each community photograph.
- Confirm consent for every identifiable person in the four community photographs before they are shown publicly.
